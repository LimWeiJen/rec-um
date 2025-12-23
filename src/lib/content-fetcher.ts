"use server";

import { promises as fs } from 'fs';
import path from 'path';
import * as XLSX from 'xlsx';

// -- Interfaces --

export interface ContentItem {
  ref: string;
  content: string;
}

export interface HomeContent {
  welcomeText: string;
  aboutUsText: string;
  aboutUsPreviewImageUrl: string;
  ourTeamText: string;
  ourTeamPreviewImageUrl: string;
  activitiesText: string;
  activitiesPreviewImageUrl: string;
  roboconText: string;
  roboconPreviewImageUrl: string;
  instagramLink: string;
  facebookLink: string;
  linkedInLink: string;
}

export interface AboutContent {
  heroImageUrl: string;
  ourFounderText: string;
  ourFounderImageUrl: string;
  ourMissionText: string;
  ourVisionText: string;
  workshopsText: string;
  industrialVisitsText: string;
  roboconText: string;
  mobilityProgramText: string;
  recTeamText: string;
}

export interface OrganizationContent {
  heroImageUrl: string;
}

export interface OrganizationMember {
  "img-url": string;
  name: string;
  position: string;
  description: string;
  "ig-link": string;
  "ws-link": string;
  "linkedin-link": string;
}

export interface OrganizationPastDirector {
  "img-url": string;
  name: string;
  year: string;
  description: string;
  "linkedin-link": string;
}

export interface ActivitiesContent {
  heroImageUrl: string;
}

export interface UpcomingActivity {
  "Image Url": string;
  "Activity Date": string;
  "Activity Description": string;
  "Activity Link": string;
}

export interface PastActivity {
  name: string;
  date: string;
  description: string;
  "img-url": string;
}

export interface Achievement {
  name: string;
  date: string;
  description: string;
  "img-url"?: string;
}

export interface RoboconContent {
  heroImageUrl: string;
  whatIsRoboconText: string;
  howWePrepareText: string;
  howWePrepareImageUrl: string;
  mechanicalTeamText: string;
  mechanicalTeamImageUrl: string;
  electricalTeamText: string;
  electricalTeamImageUrl: string;
  programmingTeamText: string;
  programmingTeamImageUrl: string;
}

export interface RoboconAchievement {
  name: string;
  date: string;
  "image-url": string;
}

// -- Helper to read from XLSX --

async function readLocalExcelContent<T>(sheetName: string): Promise<T[]> {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'content.xlsx');
    
    // Read the file
    const fileBuffer = await fs.readFile(filePath);
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    
    // Check if sheet exists
    if (!workbook.Sheets[sheetName]) {
      console.warn(`Sheet "${sheetName}" not found in content.xlsx`);
      return [];
    }

    // Convert sheet to JSON
    const data = XLSX.utils.sheet_to_json<T>(workbook.Sheets[sheetName]);
    return data;
  } catch (error) {
    console.warn(`Failed to read local Excel fallback for sheet ${sheetName}:`, error);
    return [];
  }
}

// -- Fetch Functions --

export async function fetchHomeContent(): Promise<HomeContent> {
  // 1. Try API
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/home", { cache: 'no-store' });
    if (response.ok) {
      const data: ContentItem[] = await response.json();
      return mapHomeContent(data);
    }
  } catch (error) {
    console.error("Error fetching home content from API:", error);
  }

  // 2. Try Local Excel
  try {
    const data = await readLocalExcelContent<ContentItem>('home');
    if (data.length > 0) {
      return mapHomeContent(data);
    }
  } catch (error) {
    console.error("Error reading home content from Excel:", error);
  }

  // 3. Fallback Default
  return {
    welcomeText: "Welcome to REC",
    aboutUsText: "Our mission is to create a dynamic and inclusive environment where students can explore their passion for robotics.",
    aboutUsPreviewImageUrl: "https://placehold.co/600x400?text=About+Us",
    ourTeamText: "Meet the talented and dedicated individuals who form the backbone of our club.",
    ourTeamPreviewImageUrl: "https://placehold.co/600x400?text=Our+Team",
    activitiesText: "From workshops and guest lectures to fierce competitions, there's always something happening at REC Robotics.",
    activitiesPreviewImageUrl: "https://placehold.co/600x400?text=Activities",
    roboconText: "We are passionate competitors in the annual ABU Robocon.",
    roboconPreviewImageUrl: "https://placehold.co/600x400?text=Robocon",
    instagramLink: "#",
    facebookLink: "#",
    linkedInLink: "#",
  };
}

function mapHomeContent(data: ContentItem[]): HomeContent {
  const contentMap = data.reduce((acc, item) => {
    acc[item.ref] = item.content;
    return acc;
  }, {} as Record<string, string>);

  return {
    welcomeText: contentMap["Welcome Text"] || "Welcome to REC",
    aboutUsText: contentMap["About Us Text"] || "",
    aboutUsPreviewImageUrl: contentMap["About Us Preview Image Url"] || "",
    ourTeamText: contentMap["Our Team Text"] || "",
    ourTeamPreviewImageUrl: contentMap["Our Team Preview Image Url"] || "",
    activitiesText: contentMap["Activities Text"] || "",
    activitiesPreviewImageUrl: contentMap["Activities Preview Image Url"] || "",
    roboconText: contentMap["Robocon Text"] || "",
    roboconPreviewImageUrl: contentMap["Robocon Preview Image Url"] || "",
    instagramLink: contentMap["Instagram Link"] || "#",
    facebookLink: contentMap["Facebook Link"] || "#",
    linkedInLink: contentMap["LinkedIn Link"] || "#",
  };
}

export async function fetchAboutContent(): Promise<AboutContent> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/about-us", { cache: 'no-store' });
    if (response.ok) {
      const data: ContentItem[] = await response.json();
      return mapAboutContent(data);
    }
  } catch (error) {
    console.error("Error fetching about content from API:", error);
  }

  try {
    const data = await readLocalExcelContent<ContentItem>('about-us');
    if (data.length > 0) {
      return mapAboutContent(data);
    }
  } catch (error) {
    console.error("Error reading about content from Excel:", error);
  }

  return {
    heroImageUrl: "https://placehold.co/1920x600?text=About+Hero",
    ourFounderText: "Founded by a visionary with a passion for robotics.",
    ourFounderImageUrl: "https://placehold.co/400x400?text=Founder",
    ourMissionText: "Our mission is to create a dynamic and inclusive environment.",
    ourVisionText: "To be a leading university robotics club.",
    workshopsText: "Gain practical skills.",
    industrialVisitsText: "Work with a diverse team.",
    roboconText: "Network with industry professionals.",
    mobilityProgramText: "Gain practical skills.",
    recTeamText: "Work with a diverse team.",
  };
}

function mapAboutContent(data: ContentItem[]): AboutContent {
  const contentMap = data.reduce((acc, item) => {
    acc[item.ref] = item.content;
    return acc;
  }, {} as Record<string, string>);

  return {
    heroImageUrl: contentMap["Hero Image Url"] || "",
    ourFounderText: contentMap["Our Founder Text"] || "",
    ourFounderImageUrl: contentMap["Our Founder Image Url"] || "",
    ourMissionText: contentMap["Our Mission Text"] || "",
    ourVisionText: contentMap["Our Vision Text"] || "",
    workshopsText: contentMap["Workshops Text"] || "",
    industrialVisitsText: contentMap["Industrial Visits Text"] || "",
    roboconText: contentMap["Robocon Text"] || "",
    mobilityProgramText: contentMap["Mobility Program Text"] || "",
    recTeamText: contentMap["REC Team Text"] || "",
  };
}

export async function fetchOrganizationContent(): Promise<OrganizationContent> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/organization", { cache: 'no-store' });
    if (response.ok) {
      const data: ContentItem[] = await response.json();
      return mapOrganizationContent(data);
    }
  } catch (error) {
    console.error("Error fetching organization content from API:", error);
  }

  try {
    const data = await readLocalExcelContent<ContentItem>('organization');
    if (data.length > 0) {
      return mapOrganizationContent(data);
    }
  } catch (error) {
    console.error("Error reading organization content from Excel:", error);
  }

  return {
    heroImageUrl: "https://placehold.co/1920x600?text=Organization+Hero",
  };
}

function mapOrganizationContent(data: ContentItem[]): OrganizationContent {
  const contentMap = data.reduce((acc, item) => {
    acc[item.ref] = item.content;
    return acc;
  }, {} as Record<string, string>);

  return {
    heroImageUrl: contentMap["Hero Image Url"] || "",
  };
}

export async function fetchOrganizationHierarchy(): Promise<OrganizationMember[]> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/organization-team-hierarchy", { cache: 'no-store' });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching organization hierarchy from API:", error);
  }

  try {
    const data = await readLocalExcelContent<OrganizationMember>('organization-team-hierarchy');
    if (data.length > 0) return data;
  } catch (error) {
    console.error("Error reading organization hierarchy from Excel:", error);
  }

  return [];
}

export async function fetchOrganizationPastDirectors(): Promise<OrganizationPastDirector[]> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/organization-past-director", { cache: 'no-store' });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching organization past directors from API:", error);
  }

  try {
    const data = await readLocalExcelContent<OrganizationPastDirector>('organization-past-director');
    if (data.length > 0) return data;
  } catch (error) {
    console.error("Error reading organization past directors from Excel:", error);
  }

  return [];
}

export async function fetchActivitiesContent(): Promise<ActivitiesContent> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/activities", { cache: 'no-store' });
    if (response.ok) {
      const data: ContentItem[] = await response.json();
      return mapActivitiesContent(data);
    }
  } catch (error) {
    console.error("Error fetching activities content from API:", error);
  }

  try {
    const data = await readLocalExcelContent<ContentItem>('activities');
    if (data.length > 0) {
      return mapActivitiesContent(data);
    }
  } catch (error) {
    console.error("Error reading activities content from Excel:", error);
  }

  return {
    heroImageUrl: "https://placehold.co/1920x600?text=Activities+Hero",
  };
}

function mapActivitiesContent(data: ContentItem[]): ActivitiesContent {
  const contentMap = data.reduce((acc, item) => {
    acc[item.ref] = item.content;
    return acc;
  }, {} as Record<string, string>);

  return {
    heroImageUrl: contentMap["Hero Image Url"] || "",
  };
}

export async function fetchActivitiesUpcoming(): Promise<UpcomingActivity[]> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/activities-upcoming", { cache: 'no-store' });
    if (response.ok) {
        const data: ContentItem[] = await response.json();
        return mapActivitiesUpcoming(data);
    }
  } catch (error) {
    console.error("Error fetching upcoming activities from API:", error);
  }
  
  try {
    const data = await readLocalExcelContent<ContentItem>('activities-upcoming');
    if (data.length > 0) {
        return mapActivitiesUpcoming(data);
    }
  } catch (error) {
     console.error("Error reading upcoming activities from Excel:", error);
  }

  return [];
}

function mapActivitiesUpcoming(data: ContentItem[]): UpcomingActivity[] {
    const contentMap = data.reduce((acc, item) => {
      acc[item.ref] = item.content;
      return acc;
    }, {} as Record<string, string>);

    if (contentMap["Activity Date"]) {
      return [{
        "Image Url": contentMap["Image Url"] || "",
        "Activity Date": contentMap["Activity Date"] || "",
        "Activity Description": contentMap["Activity Description"] || "",
        "Activity Link": contentMap["Activity Link"] || "#",
      }];
    }
    return [];
}


export async function fetchActivitiesPast(): Promise<PastActivity[]> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/activities-past", { cache: 'no-store' });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching past activities from API:", error);
  }

  try {
    const data = await readLocalExcelContent<PastActivity>('activities-past');
    if (data.length > 0) return data;
  } catch (error) {
    console.error("Error reading past activities from Excel:", error);
  }

  return [];
}

export async function fetchActivitiesAchievements(): Promise<Achievement[]> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/activities-achievements", { cache: 'no-store' });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching activities achievements from API:", error);
  }

  try {
    const data = await readLocalExcelContent<Achievement>('activities-achievements');
    if (data.length > 0) return data;
  } catch (error) {
    console.error("Error reading activities achievements from Excel:", error);
  }

  return [];
}

export async function fetchRoboconContent(): Promise<RoboconContent> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/robocon", { cache: 'no-store' });
    if (response.ok) {
      const data: ContentItem[] = await response.json();
      return mapRoboconContent(data);
    }
  } catch (error) {
    console.error("Error fetching robocon content from API:", error);
  }

  try {
    const data = await readLocalExcelContent<ContentItem>('robocon');
    if (data.length > 0) {
      return mapRoboconContent(data);
    }
  } catch (error) {
    console.error("Error reading robocon content from Excel:", error);
  }

  return {
    heroImageUrl: "https://placehold.co/1920x600?text=Robocon+Hero",
    whatIsRoboconText: "ABU Robocon is an annual international robotics competition.",
    howWePrepareText: "Our preparation is a year-long cycle of dedication.",
    howWePrepareImageUrl: "https://placehold.co/600x400?text=Preparation",
    mechanicalTeamText: "Designs and fabricates the robot's structure.",
    mechanicalTeamImageUrl: "https://placehold.co/600x400?text=Mech+Team",
    electricalTeamText: "Manages all wiring and power distribution.",
    electricalTeamImageUrl: "https://placehold.co/600x400?text=Elec+Team",
    programmingTeamText: "Develops the robot's control software.",
    programmingTeamImageUrl: "https://placehold.co/600x400?text=Prog+Team",
  };
}

function mapRoboconContent(data: ContentItem[]): RoboconContent {
  const contentMap = data.reduce((acc, item) => {
    acc[item.ref] = item.content;
    return acc;
  }, {} as Record<string, string>);

  return {
    heroImageUrl: contentMap["Hero Image Url"] || "",
    whatIsRoboconText: contentMap["What Is Robocon Text"] || "",
    howWePrepareText: contentMap["How We Prepare Text"] || "",
    howWePrepareImageUrl: contentMap["How We Prepare Image Url"] || "",
    mechanicalTeamText: contentMap["Mechanical Team Text"] || "",
    mechanicalTeamImageUrl: contentMap["Mechanical Team Image Url"] || "",
    electricalTeamText: contentMap["Electrical Team Text"] || "",
    electricalTeamImageUrl: contentMap["Electrical Team Image Url"] || "",
    programmingTeamText: contentMap["Programming Team Text"] || "",
    programmingTeamImageUrl: contentMap["Programming Team Image Url"] || "",
  };
}

export async function fetchRoboconAchievements(): Promise<RoboconAchievement[]> {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_CONTENT_API_URL + "/robocon-achievements", { cache: 'no-store' });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Error fetching robocon achievements from API:", error);
  }

  try {
    const data = await readLocalExcelContent<RoboconAchievement>('robocon-achievements');
    if (data.length > 0) return data;
  } catch (error) {
    console.error("Error reading robocon achievements from Excel:", error);
  }

  return [];
}
