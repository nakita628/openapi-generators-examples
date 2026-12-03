import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const preprintsRouter = t.router({
  getPreprints: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPreprints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              date_created: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_published: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              doi: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                  readOnly: false,
                }),
              ),
              is_preprint_orphan: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                  readOnly: true,
                }),
              ),
              license_record: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                  readOnly: false,
                }),
              ),
              subjects: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                  readOnly: false,
                }),
              ),
            }).annotate({ description: 'The properties of the preprint entity.', readOnly: false }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identifier of the preprint entity.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              doi: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'The URL representation of the DOI entered by the user for the preprint manuscript.',
                  readOnly: true,
                }),
              ),
              html: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                  readOnly: true,
                }),
              ),
              preprint_doi: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'The URL representation of the OSF assigned DOI for the preprint.',
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the detail page for the preprint.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the preprint entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.Struct({
            bibliographic_contributors: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                readOnly: false,
              }),
            ),
            citation: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A relationship to the citation of the preprint.',
                readOnly: true,
              }),
            ),
            identifiers: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A relationship to the identifiers associated with the preprint.',
                readOnly: true,
              }),
            ),
            license: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A relationship to the license that has been applied to the preprint.',
                readOnly: false,
              }),
            ),
            node: Schema.String.annotate({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: false,
            }),
            primary_file: Schema.String.annotate({
              description:
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              readOnly: false,
            }),
            provider: Schema.String.annotate({
              description:
                'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
              readOnly: false,
            }),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the preprint entity.',
            readOnly: false,
          }),
          type: Schema.String.annotate({
            description: 'The type identifier of the preprint entity (`preprints`).',
            readOnly: false,
          }),
        }).annotate({
          jsonSchemaExamples: [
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
  getPreprintsPreprintId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPreprintsPreprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preprint_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdBibliographicContributors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitationStyleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, preprint_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ preprint_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPreprintsPreprintIdContributors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preprint_id: Schema.String,
          attributes: Schema.optionalKey(
            Schema.Struct({
              bibliographic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                  readOnly: false,
                }),
              ),
              index: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                  readOnly: false,
                }),
              ),
              permission: Schema.optionalKey(
                Schema.Literals(['read', 'write', 'admin']).annotate({
                  description:
                    "The permission level of the contributor. The default value is 'write'.",
                  readOnly: false,
                }),
              ),
              unregistered_contributor: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'The properties of the contributor entity.',
              readOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the the canonical API endpoint for the contributor.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the contributor entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.Struct({
            node: Schema.String.annotate({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: true,
            }),
            user: Schema.String.annotate({
              description:
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              readOnly: false,
            }),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: true,
          }),
          type: Schema.String.annotate({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributorsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ preprint_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
