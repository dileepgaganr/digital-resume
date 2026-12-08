import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './component/home/home.component';
import { LayoutComponent } from './component/layout/layout.component';
import { AboutComponent } from './component/about/about.component';
import { SkillsComponent } from './component/skills/skills.component';
import { ResumeComponent } from './component/resume/resume.component';
import { ContactComponent } from './component/contact/contact.component';
import { OverviewComponent } from './component/overview/overview.component';
import { ReactiveFormsModule } from '@angular/forms';
import { IntersectionObserverDirective } from './directives/intersection-observer.directive';
import { TypewriterDirective } from './directives/typewriter.directive';
import { ProjectsComponent } from './component/projects/projects.component';
import { AvatarComponent } from './component/avatar/avatar.component';
import { ChatbotComponent } from './component/chatbot/chatbot.component';
import { CommandPaletteComponent } from './component/command-palette/command-palette.component';
import { ToastComponent } from './component/toast/toast.component';

@NgModule({
  declarations: [
    ProjectsComponent,
    AppComponent,
    HomeComponent,
    LayoutComponent,
    AboutComponent,
    SkillsComponent,
    ResumeComponent,
    ContactComponent,
    OverviewComponent,
    IntersectionObserverDirective,
    TypewriterDirective,
    AvatarComponent,
    ChatbotComponent,
    CommandPaletteComponent,
    ToastComponent,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
