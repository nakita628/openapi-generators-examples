import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const schemaResponsesRouter = t.router({
  getSchemaResponses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSchemaResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            date_created: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The date the Schema Response was created',
                readOnly: false,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The date the Schema Response was most recently changed.',
                readOnly: false,
              }),
            ),
            date_submitted: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The date the Schema Response was submitted for approval.',
                readOnly: false,
              }),
            ),
            is_original_response: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                readOnly: false,
              }),
            ),
            is_pending_current_user_approval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                readOnly: false,
              }),
            ),
            reviews_state: Schema.optionalKey(
              Schema.Literals([
                'initial',
                'in_progress',
                'approved',
                'pending_moderation',
              ]).annotate({
                description:
                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                readOnly: false,
              }),
            ),
            revision_justification: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A user provided string representing the reason a new Schema Response was needed.',
                readOnly: false,
              }),
            ),
            revision_responses: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              }),
            ),
            updated_response_keys: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                readOnly: true,
              }),
            ),
          }).annotate({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the Schema Response.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            }),
          ),
          relationships: Schema.optionalKey(
            Schema.Struct({
              actions: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                }),
              ),
              initiated_by: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                }),
              ),
              registration: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                }),
              ),
              registration_schema: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                }),
              ),
            }).annotate({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schema_response_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaResponsesSchemaResponseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schema_response_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaResponsesSchemaResponseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_response_id: Schema.String,
          attributes: Schema.Struct({
            date_created: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The date the Schema Response was created',
                readOnly: false,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The date the Schema Response was most recently changed.',
                readOnly: false,
              }),
            ),
            date_submitted: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The date the Schema Response was submitted for approval.',
                readOnly: false,
              }),
            ),
            is_original_response: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                readOnly: false,
              }),
            ),
            is_pending_current_user_approval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                readOnly: false,
              }),
            ),
            reviews_state: Schema.optionalKey(
              Schema.Literals([
                'initial',
                'in_progress',
                'approved',
                'pending_moderation',
              ]).annotate({
                description:
                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                readOnly: false,
              }),
            ),
            revision_justification: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A user provided string representing the reason a new Schema Response was needed.',
                readOnly: false,
              }),
            ),
            revision_responses: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              }),
            ),
            updated_response_keys: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                readOnly: true,
              }),
            ),
          }).annotate({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the Schema Response.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            }),
          ),
          relationships: Schema.optionalKey(
            Schema.Struct({
              actions: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                }),
              ),
              initiated_by: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                }),
              ),
              registration: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                }),
              ),
              registration_schema: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                }),
              ),
            }).annotate({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schema_response_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemaResponsesSchemaResponseIdActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schema_response_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_response_id: Schema.String,
          schema_response_action_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdSchemaBlocks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schema_response_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_response_id: Schema.String,
          schema_response_block_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
