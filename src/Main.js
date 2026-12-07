'use strict';

import { shell } from './modules/shell/Shell.js';

import { MainService } from './service/MainService.js';
import { ArchiveService } from './service/ArchiveService.js';
import { LifelogService } from './service/LifelogService.js';
import { PhotologService } from './service/PhotologService.js';
import { ReflectionService } from './service/ReflectionService.js';
import { WritingsService } from './service/WritingsService.js';

import { WritingsController } from './presentation/Writings/WritingsController.js';
import { LifelogController } from './presentation/Lifelog/LifelogController.js';
import { ArchiveController } from './presentation/Archive/ArchiveController.js';
import { ReflectionController } from './presentation/Reflection/ReflectionController.js';
import { PhotologController } from './presentation/photolog/PhotologController.js';
import { DeepLinkController } from './presentation/DeepLink/DeepLinkController.js';

import { AboutSection } from './presentation/About/AboutSection.js';
import { LinksSection } from './presentation/Links/LinksSection.js';
import { WritingsSection } from './presentation/Writings/WritingsSection.js';
import { LifelogSection } from './presentation/Lifelog/LifelogSection.js';
import { ArchiveSection } from './presentation/Archive/ArchiveSection.js';
import { ReflectionSection } from './presentation/Reflection/ReflectionSection.js';
import { PhotologSection } from './presentation/photolog/PhotologSection.js';

export default class Main {
  constructor() {
    this.curation_service = new MainService();
    this.archive_service = new ArchiveService();
    this.lifelog_service = new LifelogService();
    this.photolog_service = new PhotologService();
    this.reflection_service = new ReflectionService();
    this.writings_service = new WritingsService();
    this.taskbar = document.getElementById('taskbar');
  }

  async initialize(){
    await Promise.all([
      this.curation_service.initialize(),
      this.archive_service.initialize(),
      this.lifelog_service.initialize(),
      this.photolog_service.initialize(),
      this.reflection_service.initialize(),
      this.writings_service.initialize(),
      shell.initialize(this.taskbar)
    ]);    
  }

  async display() {
      this.about = new AboutSection(this.curation_service);
      this.links = new LinksSection(this.curation_service);
      this.writings = new WritingsController(this.curation_service, this.writings_service, new WritingsSection);
      this.lifelog = new LifelogController(this.curation_service, this.lifelog_service, new LifelogSection);
      this.archive = new ArchiveController(this.curation_service, this.archive_service, new ArchiveSection);
      this.reflection = new ReflectionController(this.curation_service, this.reflection_service, new ReflectionSection);
      this.photolog = new PhotologController(this.curation_service, this.photolog_service, new PhotologSection);

      await Promise.all([
        this.about.show(),
        this.links.show(),
        this.writings.displaySection(),
        this.lifelog.displaySection(),
        this.archive.displaySection(),
        this.reflection.displaySection(),
        this.photolog.displaySection()
      ]);

      shell.initLayoutMemory();
      shell.updateLayout();
  }

  handleDeepLink() {
    const section_map = {
        writings: { element: this.writings.section_view, icon: '/assets/icons/blog.png' },
        reflection: { element: this.reflection.section_view, icon: '/assets/icons/reflection.png' },
        lifelog: { element: this.lifelog.section_view, icon: '/assets/icons/lifelog.png' },
        archive: { element: this.archive.section_view, icon: '/assets/icons/archive.png' },
        photolog: { element: this.photolog.section_view, icon: '/assets/icons/photographer.png' }
    };

    const element = new DeepLinkController();
    const section_name = element.getSectionName();

    element.setSectionMeta(section_map[section_name]);
  }
}

