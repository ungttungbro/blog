'use strict';

import { Templates } from "../../modules/site/Templates.js";
import { ArchiveService } from "../../service/ArchiveService.js";
import { WritingsService } from "../../service/WritingsService.js";
import { LifelogService } from "../../service/LifelogService.js";
import { ReflectionService } from "../../service/ReflectionService.js";
import { PhotologService } from "../../service/PhotologService.js";

export class DeepLinkController {
    constructor() {
        this._SECTION_NAME = 'section';
        this._ID = 'id';
        this._ORIENTATION = 'orientation';

        this.initialize();
    }

    setSectionName(section_name) {
        this.section_name = section_name;
    }

    getSectionName() {
        return this.section_name;
    }

    setSectionMeta(section_meta) {
        this.section_meta = section_meta;
    }

    getSectionMeta() {
        return this.section_meta;
    }
   
    async initialize() {
        const params = new URLSearchParams(location.search);
        if (params.size !== 3) return "Invalid URL parameters: expected 3 parameters."

        this.section_name = params.get(this._SECTION_NAME);
        this.id = params.get(this._ID);
        this.orientation = params.get(this._ORIENTATION);

        const record = await this.getContentByParams(params);
        if (!record) {
            Templates.showMessage('요청하신 콘텐츠를 찾을수 없습니다.', 'warning');
            return "state of record is empty!!";
        }

        const el = this.getSectionElement();
        if (!el) return "state of element is empty!!";

        this.showContent(el, this.section_name, this.id, record);
    }

    showContent(element, section_name, key, value) {
        if (section_name === 'archive') {
            element.presentPost(section_name, key, value);
        } else if (section_name === 'writings' || section_name === 'reflection') {
            element.presentPost(key, value, element.getPostClickHandler());
        } else {
            element.presentPost(section_name, key, value, element.getPostClickHandler());
        }
    }

    async getContentByParams(params) {
        const section = params.get(this._SECTION_NAME);
        const id = params.get(this._ID);
        const record = await this.getContent(section, id);

        return record;
    }

    async getContent(section, id) {        
        let data = null;

        switch(section) {
            case 'writings' : {
                data = await new WritingsService().getDtoMap(); 
                break;
            }

            case 'lifelog' : { 
                data = await new LifelogService().getDtoMap(); 
                break;
            }

            case 'archive' : { 
                data = await new ArchiveService().getDtoMap(); 
                break;
            }

            case 'reflection' : { 
                data = await new ReflectionService().getDtoMap(); 
                break;
            }

            case 'photolog' : { 
                data = await new PhotologService().getDtoMap(); 
                break;
            }

            default : return;
        }

        const record = data.get(id);

        return record;
    }

    getSectionElement() {
        const section_meta = this.getSectionMeta();
        const section_el = section_meta.element;
        return section_el;
    }
}