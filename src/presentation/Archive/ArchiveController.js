'use strict';

export class ArchiveController {
    constructor(MainService, ArchiveService, View) {
        this.curation_service = MainService;
        this.archive_service = ArchiveService;
        this.section_view = View;

        this.initialize();
    }
   
    async initialize() {}

    /**
     * Archive 섹션 블록을 표현한다.
     * 섹션 블록은 큐레이션 data를 활용하므로 curation_service를 활용한다.
     */
    async displaySection() {
        const archiveDtoMap = await this.archive_service.getDtoMap();
        const CurationDTO = await this.curation_service.getArchive();

        this.section_view.setOriginalDTO(archiveDtoMap);
        this.section_view.setCurationDTO(CurationDTO);

        this.section_view.show();
    }
}