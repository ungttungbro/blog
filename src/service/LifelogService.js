'use strict';

import { SiteLibrary } from "../modules/common/SiteLibrary.js";
import { BlogDAO } from '../dao/BlogDAO.js';

export class LifelogService {
    constructor() {
        this.initialize();
    }

    async initialize() {
        this.dao = await BlogDAO.create();
    }

    async getDtoMap() {
        const records = await this.dao.findLifelog();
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
            location: value.location,
            type: value.type,
            tags: value.tags,
            orientation: value.orientation,
            contentUrl: value.contentUrl            
        };

        return DTO;
    }
}