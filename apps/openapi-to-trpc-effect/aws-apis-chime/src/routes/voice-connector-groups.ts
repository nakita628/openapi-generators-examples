import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema,
  CreateVoiceConnectorGroupResponseSchema,
  DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema,
  E164PhoneNumberSchema,
  GetVoiceConnectorGroupResponseSchema,
  ListVoiceConnectorGroupsResponseSchema,
  UpdateVoiceConnectorGroupResponseSchema,
  VoiceConnectorItemSchema,
} from '../components'

const t = initTRPC.create()

export const voiceConnectorGroupsRouter = t.router({
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorGroupId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('associate-phone-numbers'),
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
          ForceAssociate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'next-token': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVoiceConnectorGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime Voice Connector group.' }),
          VoiceConnectorItems: Schema.optionalKey(
            Schema.Array(VoiceConnectorItemSchema).annotate({
              description: 'The Amazon Chime Voice Connectors to route inbound calls to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateVoiceConnectorGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorGroupId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceConnectorGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorGroupId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime Voice Connector group.' }),
          VoiceConnectorItems: Schema.Array(VoiceConnectorItemSchema).annotate({
            description: 'The <code>VoiceConnectorItems</code> to associate with the group.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateVoiceConnectorGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorGroupId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorGroupId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('disassociate-phone-numbers'),
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
