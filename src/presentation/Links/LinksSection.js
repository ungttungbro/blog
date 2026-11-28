'use strict';

import { Templates } from "../../modules/site/Templates.js";
import { LinksConfig } from "./LinksConfig.js";

export class LinksSection {
    constructor(links_service) {
        this.linksService = links_service;
        this.initialize();
    }

    async initialize() {
        const section_id = 'links';
        this.linksSectionElement = document.getElementById(section_id);
    }

    show() {
        try {            
            this.renderLinks();
        } catch (error) {
            console.log('error state : ', error);
        }
    }

    renderLinks() {
        const links_section_header = Templates.createSectionHeader(
            LinksConfig.CaptionImgId,
            LinksConfig.CaptionId,
            LinksConfig.SectionHeaderClassName,
            LinksConfig.SectionHeaderIcon,
            LinksConfig.CaptionText,
            'links Title Icon'
        );

        this.linksSectionElement.appendChild(links_section_header);

        const links_list = this.renderLinksList();
        this.linksSectionElement.appendChild(links_list);
    }

    renderLinksList() {
        const links_list = document.createElement('div');
        links_list.id = LinksConfig.ListId;

        const oldMyWeb = this.generateLinksItem(
            this.linksService.linksData.oldMyWeb,
            'Old My Web'
        );

        const thanks_to = this.generateLinksItem(
            this.linksService.linksData.thanksTo,
            'Thanks to...'
        );
        
        links_list.appendChild(oldMyWeb);        
        links_list.appendChild(thanks_to);
        
        return links_list;
    }

    generateLinksItem(links_view_data, links_name) {
        const frag = document.createDocumentFragment();

        const element = document.createElement('div');
        element.className = LinksConfig.ItemListClassName;

        const caption = document.createElement('div');
        caption.textContent = links_name;
        frag.appendChild(caption);

        frag.appendChild(document.createElement('hr'));
        const data = links_view_data;

        const ul = document.createElement('ul');
        
        for (const [_, value] of data) {
            const li = document.createElement('li');

            const a = document.createElement('a');
            a.href = value[0];
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = value[1];            
                    
            li.appendChild(a);
            ul.appendChild(li);
        }

        frag.appendChild(ul);

        element.appendChild(frag);

        return element;
    }
}