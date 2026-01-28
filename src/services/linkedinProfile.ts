// LinkedIn Profile Details Service
// Since LinkedIn doesn't provide a public API, this service stores profile information
// that can be manually updated with current LinkedIn details

export interface LinkedInProfile {
  name: string;
  headline: string;
  location: string;
  company: string;
  experience: string;
  education: string;
  skills: string[];
  summary: string;
  profileUrl: string;
}

class LinkedInProfileService {
  private profileData: LinkedInProfile;

  constructor() {
    // Default profile data - can be updated manually
    this.profileData = {
      name: "Karan Singh Negi",
      headline: "WEB/APP Developer",
      location: "India",
      company: "_",
      experience: "WEB/APP Developer with expertise in modern web technologies, building responsive and user-friendly applications.",
      education: "Bachelor of Computer Applications (BCA) from G.G.S.I.P University",
      skills: [
        "App Development",
        "Web Development", 
        "Frontend Development",
        "Object-Oriented Programming",
        "Problem Solving"
      ],
      summary: "WEB/App Developer (Fresher) with strong technical skills and a solid foundationPython, Java, React, Flutter and MySQL. Skilled in building desktop applications, websites and games, with strong problem-solving ability.",
      profileUrl: "https://linkedin.com/in/karan-singh-negi-0098532b5"
    };
  }

  /**
   * Get LinkedIn profile data
   */
  async getProfileData(): Promise<LinkedInProfile> {
    return this.profileData;
  }

  /**
   * Update profile data manually
   */
  updateProfileData(newData: Partial<LinkedInProfile>): void {
    this.profileData = { ...this.profileData, ...newData };
  }

  /**
   * Get profile headline
   */
  getHeadline(): string {
    return this.profileData.headline;
  }

  /**
   * Get current company
   */
  getCurrentCompany(): string {
    return this.profileData.company;
  }

  /**
   * Get location
   */
  getLocation(): string {
    return this.profileData.location;
  }

  /**
   * Get skills
   */
  getSkills(): string[] {
    return this.profileData.skills;
  }

  /**
   * Get experience summary
   */
  getExperience(): string {
    return this.profileData.experience;
  }

  /**
   * Get education
   */
  getEducation(): string {
    return this.profileData.education;
  }

  /**
   * Get profile summary
   */
  getSummary(): string {
    return this.profileData.summary;
  }

  /**
   * Get profile URL
   */
  getProfileUrl(): string {
    return this.profileData.profileUrl;
  }
}

export default LinkedInProfileService; 