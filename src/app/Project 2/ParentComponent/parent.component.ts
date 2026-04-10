import { Component } from "@angular/core";
import { ProfileCardComponent } from "../ChildComponent/child.component";

@Component({
    selector: 'app-avatar-parent',
    standalone: true,
    imports: [ProfileCardComponent],
    template: `
        <div class="main-container">
            <h1>Profile cards</h1>

            <div class="cards-container">
                <profile-card>
                   <img card-avatar src="" alt="">

                   <div card-info>
                        <h3>Sara Chen</h3>
                        <p>Frontend Engineer</p>
                   </div>

                   <div card-actions>
                        <button>Message</button>
                        <button>Follow</button>
                    </div>

                    <span class="badge online">Online</span>
                </profile-card>

                <profile-card>
                    <img card-avatar src="https://i.pravatar.cc/150?img=64" alt="Alex Rivera" />
                    
                    <div card-info>
                        <h3>Alex Rivera</h3>
                        <p>UI/UX Designer</p>
                    </div>
                    
                    <div card-actions>
                        <button>Message</button>
                        <button>Hire Me</button>
                    </div>
                    
                    <!-- This will also go into the catch-all slot -->
                    <span class="badge offline">Away</span>
                </profile-card>
            </div>
        </div>
    `
})
export class ProfileCardParent{
    
}