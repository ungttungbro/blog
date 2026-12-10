'use strict';

import { SiteLibrary } from "../modules/common/SiteLibrary.js";
import { BlogDAO } from '../dao/BlogDAO.js';

export class WritingsService {
    constructor() {
        this.initialize();
    }

    async initialize() {
        this.dao = await BlogDAO.create();
    }

    async getDtoMap() {
        const records = await this.dao.findWritings();
        return await this.createDtoMap(records.entries);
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
            type: value.type,
            title: value.title,
            description: value.description,
            orientation: value.orientation,
            thumbnails: value.thumbnails,
            contentUrl: value.contentUrl            
        };

        return DTO;
    }
}