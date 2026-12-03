import { initTRPC } from '@trpc/server'
import { associationRouter } from './association'
import { bioentityRouter } from './bioentity'
import { bioentitysetRouter } from './bioentityset'
import { camRouter } from './cam'
import { evidenceRouter } from './evidence'
import { genomeRouter } from './genome'
import { graphRouter } from './graph'
import { identifierRouter } from './identifier'
import { individualRouter } from './individual'
import { martRouter } from './mart'
import { metadataRouter } from './metadata'
import { mmeRouter } from './mme'
import { nlpRouter } from './nlp'
import { ontolRouter } from './ontol'
import { ontologyRouter } from './ontology'
import { owlRouter } from './owl'
import { pairRouter } from './pair'
import { relationRouter } from './relation'
import { searchRouter } from './search'
import { simRouter } from './sim'
import { variationRouter } from './variation'

const t = initTRPC.create()

export const appRouter = t.router({
  association: associationRouter,
  bioentity: bioentityRouter,
  bioentityset: bioentitysetRouter,
  cam: camRouter,
  evidence: evidenceRouter,
  genome: genomeRouter,
  graph: graphRouter,
  identifier: identifierRouter,
  individual: individualRouter,
  mart: martRouter,
  metadata: metadataRouter,
  mme: mmeRouter,
  nlp: nlpRouter,
  ontol: ontolRouter,
  ontology: ontologyRouter,
  owl: owlRouter,
  pair: pairRouter,
  relation: relationRouter,
  search: searchRouter,
  sim: simRouter,
  variation: variationRouter,
})
