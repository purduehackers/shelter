import type { PayloadResponse, ShelterProject } from "../types/shelter";

export const CMS_URL = "https://cms.purduehackers.com";

// Use the same public listing for the corkboard and its sitemap.
export async function listProjects() {
  const projects: ShelterProject[] = [];
  for (let page = 1; ; page++) {
    const response = await fetch(`${CMS_URL}/api/shelter?depth=1&limit=100&page=${page}`);
    if (!response.ok) throw new Error(`Project list returned ${response.status}`);
    const data: PayloadResponse<ShelterProject> = await response.json();
    projects.push(...data.docs);
    if (!data.hasNextPage || page >= data.totalPages) return projects;
  }
}
