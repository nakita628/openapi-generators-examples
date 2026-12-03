import { initTRPC } from '@trpc/server'
import { createPathwayRouter } from './create-pathway'
import { findInteractionsRouter } from './find-interactions'
import { findPathwaysByLiteratureRouter } from './find-pathways-by-literature'
import { findPathwaysByTextRouter } from './find-pathways-by-text'
import { findPathwaysByXrefRouter } from './find-pathways-by-xref'
import { getColoredPathwayRouter } from './get-colored-pathway'
import { getCurationTagHistoryRouter } from './get-curation-tag-history'
import { getCurationTagsRouter } from './get-curation-tags'
import { getCurationTagsByNameRouter } from './get-curation-tags-by-name'
import { getOntologyTermsByPathwayRouter } from './get-ontology-terms-by-pathway'
import { getPathwayRouter } from './get-pathway'
import { getPathwayAsRouter } from './get-pathway-as'
import { getPathwayHistoryRouter } from './get-pathway-history'
import { getPathwayInfoRouter } from './get-pathway-info'
import { getPathwaysByOntologyTermRouter } from './get-pathways-by-ontology-term'
import { getPathwaysByParentOntologyTermRouter } from './get-pathways-by-parent-ontology-term'
import { getRecentChangesRouter } from './get-recent-changes'
import { getUserByOrcidRouter } from './get-user-by-orcid'
import { getXrefListRouter } from './get-xref-list'
import { listOrganismsRouter } from './list-organisms'
import { listPathwaysRouter } from './list-pathways'
import { loginRouter } from './login'
import { removeCurationTagRouter } from './remove-curation-tag'
import { removeOntologyTagRouter } from './remove-ontology-tag'
import { saveCurationTagRouter } from './save-curation-tag'
import { saveOntologyTagRouter } from './save-ontology-tag'
import { updatePathwayRouter } from './update-pathway'

const t = initTRPC.create()

export const appRouter = t.router({
  createPathway: createPathwayRouter,
  findInteractions: findInteractionsRouter,
  findPathwaysByLiterature: findPathwaysByLiteratureRouter,
  findPathwaysByText: findPathwaysByTextRouter,
  findPathwaysByXref: findPathwaysByXrefRouter,
  getColoredPathway: getColoredPathwayRouter,
  getCurationTagHistory: getCurationTagHistoryRouter,
  getCurationTags: getCurationTagsRouter,
  getCurationTagsByName: getCurationTagsByNameRouter,
  getOntologyTermsByPathway: getOntologyTermsByPathwayRouter,
  getPathway: getPathwayRouter,
  getPathwayAs: getPathwayAsRouter,
  getPathwayHistory: getPathwayHistoryRouter,
  getPathwayInfo: getPathwayInfoRouter,
  getPathwaysByOntologyTerm: getPathwaysByOntologyTermRouter,
  getPathwaysByParentOntologyTerm: getPathwaysByParentOntologyTermRouter,
  getRecentChanges: getRecentChangesRouter,
  getUserByOrcid: getUserByOrcidRouter,
  getXrefList: getXrefListRouter,
  listOrganisms: listOrganismsRouter,
  listPathways: listPathwaysRouter,
  login: loginRouter,
  removeCurationTag: removeCurationTagRouter,
  removeOntologyTag: removeOntologyTagRouter,
  saveCurationTag: saveCurationTagRouter,
  saveOntologyTag: saveOntologyTagRouter,
  updatePathway: updatePathwayRouter,
})
