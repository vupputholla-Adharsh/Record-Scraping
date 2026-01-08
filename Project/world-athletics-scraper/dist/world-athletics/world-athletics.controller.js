"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldAthleticsController = void 0;
const common_1 = require("@nestjs/common");
const world_athletics_service_1 = require("./world-athletics.service");
let WorldAthleticsController = class WorldAthleticsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async getAsia50m() {
        return this.service.scrapeMen50mAsia();
    }
};
exports.WorldAthleticsController = WorldAthleticsController;
__decorate([
    (0, common_1.Get)('men-50m-asia'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WorldAthleticsController.prototype, "getAsia50m", null);
exports.WorldAthleticsController = WorldAthleticsController = __decorate([
    (0, common_1.Controller)('world-athletics'),
    __metadata("design:paramtypes", [world_athletics_service_1.WorldAthleticsService])
], WorldAthleticsController);
//# sourceMappingURL=world-athletics.controller.js.map