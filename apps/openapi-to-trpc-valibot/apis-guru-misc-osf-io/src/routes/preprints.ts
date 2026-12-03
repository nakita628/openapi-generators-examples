import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const preprintsRouter = t.router({
  getPreprints: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPreprints: t.procedure
    .input(
      v.pipe(
        v.object({
          attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  date_created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_published: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  doi: v.pipe(
                    v.string(),
                    v.description(
                      'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  is_preprint_orphan: v.pipe(
                    v.boolean(),
                    v.description(
                      "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  license_record: v.pipe(
                    v.string(),
                    v.description(
                      'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  subjects: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                }),
              ),
              v.description('The properties of the preprint entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The identifier of the preprint entity.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  doi: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'The URL representation of the DOI entered by the user for the preprint manuscript.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  html: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  preprint_doi: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'The URL representation of the OSF assigned DOI for the preprint.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the detail page for the preprint.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the preprint entity.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          relationships: v.pipe(
            v.object({
              bibliographic_contributors: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
              ),
              citation: v.optional(
                v.pipe(
                  v.string(),
                  v.description('A relationship to the citation of the preprint.'),
                  v.metadata({ readOnly: true }),
                ),
              ),
              identifiers: v.optional(
                v.pipe(
                  v.string(),
                  v.description('A relationship to the identifiers associated with the preprint.'),
                  v.metadata({ readOnly: true }),
                ),
              ),
              license: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A relationship to the license that has been applied to the preprint.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
              ),
              node: v.pipe(
                v.string(),
                v.description(
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                ),
                v.metadata({ readOnly: false }),
              ),
              primary_file: v.pipe(
                v.string(),
                v.description(
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                ),
                v.metadata({ readOnly: false }),
              ),
              provider: v.pipe(
                v.string(),
                v.description(
                  'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                ),
                v.metadata({ readOnly: false }),
              ),
            }),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the preprint entity.',
            ),
            v.metadata({ readOnly: false }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the preprint entity (`preprints`).'),
            v.metadata({ readOnly: false }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {},
                relationships: {
                  node: { data: { id: '{node_id}', type: 'nodes' } },
                  primary_file: { data: { id: '{primary_file_id}', type: 'primary_files' } },
                  provider: { data: { id: '{preprint_provider_id}', type: 'providers' } },
                },
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintId: t.procedure.input(v.object({ preprint_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPreprintsPreprintId: t.procedure
    .input(
      v.object({
        preprint_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                data: {
                  attributes: { doi: '{doi}' },
                  id: '{preprint_id}',
                  relationships: {
                    primary_file: { data: { id: '{file_id}', type: 'primary_files' } },
                  },
                },
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdBibliographicContributors: t.procedure
    .input(v.object({ preprint_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitation: t.procedure
    .input(v.object({ preprint_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitationStyleId: t.procedure
    .input(v.object({ style_id: v.string(), preprint_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributors: t.procedure
    .input(v.object({ preprint_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPreprintsPreprintIdContributors: t.procedure
    .input(
      v.object({
        preprint_id: v.string(),
        attributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                bibliographic: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                index: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                  ),
                  v.metadata({ readOnly: false }),
                ),
                permission: v.pipe(
                  v.picklist(['read', 'write', 'admin']),
                  v.description(
                    "The permission level of the contributor. The default value is 'write'.",
                  ),
                  v.metadata({ readOnly: false }),
                ),
                unregistered_contributor: v.pipe(
                  v.string(),
                  v.description(
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('The properties of the contributor entity.'),
            v.metadata({ readOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.partial(
              v.object({
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('A link to the the canonical API endpoint for the contributor.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('URLs to alternative representations of the contributor entity.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        relationships: v.pipe(
          v.object({
            node: v.pipe(
              v.string(),
              v.description(
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              ),
              v.metadata({ readOnly: true }),
            ),
            user: v.pipe(
              v.string(),
              v.description(
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              ),
              v.metadata({ readOnly: false }),
            ),
          }),
          v.description(
            'URLs to other entities or entity collections that have a relationship to the contributor entity.',
          ),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type identifier of the contributor entity (`contributors`).'),
          v.metadata({ readOnly: true }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributorsUserId: t.procedure
    .input(v.object({ preprint_id: v.string(), user_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
