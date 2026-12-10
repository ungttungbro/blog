'use strict';

import { SiteLibrary } from "../modules/common/SiteLibrary.js";
import { BlogDAO } from '../dao/BlogDAO.js';

export class PhotologService {
    constructor() {
        this.initialize();
    }

    async initialize() {
        this.dao = await BlogDAO.create();
    }

    async getDtoMap() {
        const records = await this.dao.findAllPhotolog();
        return await this.createDtoMap(records.entries);
    }

    async getPhotologRecord(id) {
        const record = await this.dao.findPhotolog(id);
        return await this.createDtoMap(record);
    }

    async createDtoMap(data) {
        const dtoMap = new Map();

        for (const [key, value] of Object.entries(data)) {
            dtoMap.set(key, await this.createDTO(key, value));
        }

        return dtoMap;
    }

    async createDTO(key, value) {
        const DTO = {
            id: await SiteLibrary.hashString(key),            
            date: value.date,
            location: value.location,
            type: value.type,
            title: value.title,
            thumbnails: value.thumbnails,
            tags: value.tags,
            description: value.description,
            contentUrl: value.contentUrl,
            orientation: value.orientation        
        };

        return DTO;
    }
}