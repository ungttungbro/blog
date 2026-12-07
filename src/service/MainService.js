'use strict';

import { SiteLibrary } from "../modules/common/SiteLibrary.js";
import { MainDAO } from '../dao/MainDAO.js';

export class MainService {
    constructor() {
        this.aboutData = null;
        this.linksData = null;
        this.writings = null;
        this.reflection = null;
        this.lifelog = null;
        this.archive = null;
        this.photolog = null;
    }

    async initialize() {
        try {
            //dao를 호출하여 초기화함 (비동기 초기화)  
            this.dao = await MainDAO.create();

            [
                this.aboutData,
                this.linksData,
                this.writings,
                this.reflection,
                this.lifelog,
                this.archive,
                this.photolog,
            ] = await Promise.all([
                this.buildAboutData(),
                this.buildLinksData(),
                this.metaData(this.dao.findWritings().entries),
                this.metaData(this.dao.findReflection().entries),
                this.metaData(this.dao.findLifelog().entries),
                this.metaData(this.dao.findArchive().entries),
                this.metaData(this.dao.findPhotolog().entries)
            ]);
        } catch (error) {
            console.log ('Main Service : ', error);
        }
    }

    buildAboutData() { 
        const about = {
            specs: this.buildSpecsData(),
            contacts: this.buildContactsData(),
            photos: this.buildPhotosData()
        };

        return about;
    }

    buildPhotosData() {
        const photo_records = this.dao.findAboutPhotos(); 
        const photo_path = SiteLibrary.generateRandomNumber(photo_records.length);

        const dtoMap = new Map();
        dtoMap.set('featured_photo_path', photo_records[photo_path]);
        dtoMap.set('photo_records_size', photo_records.length);
        dtoMap.set('photos_data', photo_records);

        return dtoMap;
    }

    buildSpecsData() {
        const spec_records = this.dao.findAboutSpecs();

        const dtoMap = new Map();
        dtoMap.set('닉네임', spec_records['닉네임']);
        //dtoMap.set('전공', spec_records['전공']);
        //dtoMap.set('직업', spec_records['직업']);

        return dtoMap;
    }

    buildContactsData() {
        const contact_records = this.dao.findAboutContacts();

        const dtoMap = new Map();
        dtoMap.set('이메일', contact_records['email']);
        dtoMap.set('홈페이지', contact_records['homepage']); 
        dtoMap.set('깃허브', contact_records['github']); 
          
        return dtoMap;
    }

    buildLinksData() { 
        const Links = {
            oldMyWeb: this.toSectionMap(this.dao.findOldMyWeb()),
            thanksTo: this.toSectionMap(this.dao.findThanksTo())
        };

        return Links;
    }

    async getWritings() {
        return await this.writings;
    }

    async getLifelog() {
        return await this.lifelog;
    }

    async getArchive() {
        return await this.archive;
    }

    async getReflection() {
        return await this.reflection;
    }

    async getPhotolog() {
        return await this.photolog;
    }

    toSectionMap(data) {
        const dtoMap = new Map();

        for (const [key, value] of Object.entries(data)) {
            dtoMap.set(key, value);
        }

        return dtoMap;
    }

    async metaData(data) {
        const dtoMap = new Map();

        for (const [key, value] of Object.entries(data)) {
            const blog = {
                date: value.date,
                id: await SiteLibrary.hashString(key),
                location: value.location,
                type: value.type,
                title: value.title,
                thumbnails: value.thumbnails,
                tags: value.tags,
                description: value.description,
                contentUrl: value.contentUrl,
                files: value.files,
                orientation: value.orientation
            };

            dtoMap.set(key, blog);
        }

        return dtoMap;
    }
}