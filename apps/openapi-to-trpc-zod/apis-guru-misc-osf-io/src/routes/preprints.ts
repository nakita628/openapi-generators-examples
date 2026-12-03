import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const preprintsRouter = t.router({
  getPreprints: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPreprints: t.procedure
    .input(
      z
        .object({
          attributes: z
            .object({
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_published: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              doi: z
                .string()
                .meta({
                  description:
                    'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                  readOnly: false,
                })
                .exactOptional(),
              is_preprint_orphan: z
                .boolean()
                .meta({
                  description:
                    "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                  readOnly: true,
                })
                .exactOptional(),
              license_record: z
                .string()
                .meta({
                  description:
                    'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                  readOnly: false,
                })
                .exactOptional(),
              subjects: z
                .array(z.string())
                .meta({
                  description:
                    'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the preprint entity.', readOnly: false })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The identifier of the preprint entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              doi: z
                .url()
                .meta({
                  description:
                    'The URL representation of the DOI entered by the user for the preprint manuscript.',
                  readOnly: true,
                })
                .exactOptional(),
              html: z
                .url()
                .meta({
                  description:
                    'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                  readOnly: true,
                })
                .exactOptional(),
              preprint_doi: z
                .url()
                .meta({
                  description: 'The URL representation of the OSF assigned DOI for the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the preprint entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              bibliographic_contributors: z
                .string()
                .meta({
                  description:
                    'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                  readOnly: false,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A relationship to the citation of the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description: 'A relationship to the identifiers associated with the preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description:
                    'A relationship to the license that has been applied to the preprint.',
                  readOnly: false,
                })
                .exactOptional(),
              node: z
                .string()
                .meta({
                  description:
                    'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                  readOnly: false,
                }),
              primary_file: z
                .string()
                .meta({
                  description:
                    "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                  readOnly: false,
                }),
              provider: z
                .string()
                .meta({
                  description:
                    'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                  readOnly: false,
                }),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the preprint entity.',
              readOnly: false,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the preprint entity (`preprints`).',
              readOnly: false,
            }),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintId: t.procedure.input(z.object({ preprint_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPreprintsPreprintId: t.procedure
    .input(
      z.object({
        preprint_id: z.string(),
        body: z
          .object({})
          .meta({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdBibliographicContributors: t.procedure
    .input(z.object({ preprint_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitation: t.procedure
    .input(z.object({ preprint_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitationStyleId: t.procedure
    .input(z.object({ style_id: z.string(), preprint_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributors: t.procedure
    .input(z.object({ preprint_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPreprintsPreprintIdContributors: t.procedure
    .input(
      z.object({
        preprint_id: z.string(),
        attributes: z
          .object({
            bibliographic: z
              .boolean()
              .meta({
                description:
                  'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                readOnly: false,
              })
              .exactOptional(),
            index: z
              .int()
              .meta({
                description:
                  "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                readOnly: false,
              })
              .exactOptional(),
            permission: z
              .enum(['read', 'write', 'admin'])
              .meta({
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
              })
              .exactOptional(),
            unregistered_contributor: z
              .string()
              .meta({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the contributor entity.', readOnly: false })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
            readOnly: true,
          })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          })
          .exactOptional(),
        relationships: z
          .object({
            node: z
              .string()
              .meta({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            user: z
              .string()
              .meta({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
          })
          .meta({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: true,
          }),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributorsUserId: t.procedure
    .input(z.object({ preprint_id: z.string(), user_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
