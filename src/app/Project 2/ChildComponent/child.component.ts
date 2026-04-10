import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";

@Component({
    selector: 'profile-card',
    standalone: true,
    imports : [CommonModule],
    template: `
    <div class="profile-card">
        <div class="avatar-container">
            <ng-content select="[card-avatar]"></ng-content>
        </div>

        <div class="info">
            <ng-content select="[card-info]"></ng-content>
        </div>

        <div class="actions">
            <ng-content select="[card-actions]"></ng-content>
        </div>

        <div class="extra-content">
            <ng-content></ng-content>
        </div>
    </div>`,
    styleUrl: "./child.component.css",

})
export class ProfileCardComponent {

}