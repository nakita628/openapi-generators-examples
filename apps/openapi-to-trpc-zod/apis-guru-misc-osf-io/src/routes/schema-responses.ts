import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const schemaResponsesRouter = t.router({
  getSchemaResponses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSchemaResponses: t.procedure
    .input(
      z
        .object({
          attributes: z
            .object({
              date_created: z
                .int()
                .meta({ description: 'The date the Schema Response was created', readOnly: false })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                })
                .exactOptional(),
              date_submitted: z
                .int()
                .meta({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                })
                .exactOptional(),
              is_original_response: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                })
                .exactOptional(),
              is_pending_current_user_approval: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                })
                .exactOptional(),
              reviews_state: z
                .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                .meta({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_justification: z
                .string()
                .meta({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                })
                .exactOptional(),
              updated_response_keys: z
                .array(z.any())
                .meta({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            })
            .exactOptional(),
          relationships: z
            .object({
              actions: z
                .url()
                .meta({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              initiated_by: z
                .url()
                .meta({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .url()
                .meta({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_schema: z
                .url()
                .meta({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  revision_justification: 'I made a mistake.',
                  revision_responses: { Q1: 'updated response' },
                },
                type: 'schema-responses',
              },
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseId: t.procedure
    .input(z.object({ schema_response_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaResponsesSchemaResponseId: t.procedure
    .input(z.object({ schema_response_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaResponsesSchemaResponseId: t.procedure
    .input(
      z.object({
        schema_response_id: z.string(),
        attributes: z
          .object({
            date_created: z
              .int()
              .meta({ description: 'The date the Schema Response was created', readOnly: false })
              .exactOptional(),
            date_modified: z
              .int()
              .meta({
                description: 'The date the Schema Response was most recently changed.',
                readOnly: false,
              })
              .exactOptional(),
            date_submitted: z
              .int()
              .meta({
                description: 'The date the Schema Response was submitted for approval.',
                readOnly: false,
              })
              .exactOptional(),
            is_original_response: z
              .boolean()
              .meta({
                description:
                  'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                readOnly: false,
              })
              .exactOptional(),
            is_pending_current_user_approval: z
              .boolean()
              .meta({
                description:
                  'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                readOnly: false,
              })
              .exactOptional(),
            reviews_state: z
              .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
              .meta({
                description:
                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                readOnly: false,
              })
              .exactOptional(),
            revision_justification: z
              .string()
              .meta({
                description:
                  'A user provided string representing the reason a new Schema Response was needed.',
                readOnly: false,
              })
              .exactOptional(),
            revision_responses: z
              .object({})
              .meta({
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              })
              .exactOptional(),
            updated_response_keys: z
              .array(z.any())
              .meta({
                description:
                  'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the detail page for a Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the Schema Response entity.',
            readOnly: false,
          })
          .exactOptional(),
        relationships: z
          .object({
            actions: z
              .url()
              .meta({
                description:
                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            initiated_by: z
              .url()
              .meta({
                description:
                  'A link to the User who initiated the creation of the Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            registration: z
              .url()
              .meta({
                description: 'A link to the Registration for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            registration_schema: z
              .url()
              .meta({
                description: 'A link to the Registration Schema for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Links to other entities or entity collections that have a relationship to the file entity.',
            readOnly: false,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdActions: t.procedure
    .input(z.object({ schema_response_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemaResponsesSchemaResponseIdActions: t.procedure
    .input(z.object({ schema_response_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId: t.procedure
    .input(z.object({ schema_response_id: z.string(), schema_response_action_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdSchemaBlocks: t.procedure
    .input(z.object({ schema_response_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId: t.procedure
    .input(z.object({ schema_response_id: z.string(), schema_response_block_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
