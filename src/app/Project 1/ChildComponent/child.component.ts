import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
    selector: 'app-notification-banner',
    standalone: true,
    imports: [CommonModule],
    template : `
        @if(visible){
            <div class="notification-banner" [ngClass]="type">
                <div class="content">
                    <ng-container class="icon">{{getIcon()}}</ng-container>
                    <ng-content></ng-content>
                </div>
                <button class="dismiss-btn" (click)="dismiss()">
                    X
                </button>
            </div>
        }
    `,
    styleUrl: './child.component.css',
})
export class NotificationBannerChild{
    @Input() type: 'success' | 'warning' | 'error' = 'success';
    visible = true;

    dismiss(){
        this.visible = false;
    }

    getIcon(): string {
        switch(this.type){
            case 'success': return '✅';
            case 'warning': return '⚠️';
            case 'error':   return '❌';
            default:
                return '❌';
        }
    }
}