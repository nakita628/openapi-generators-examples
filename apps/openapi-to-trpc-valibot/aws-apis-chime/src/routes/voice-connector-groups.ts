import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('associate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
        ForceAssociate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            ),
          ),
        ),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroups: t.procedure
    .input(
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListVoiceConnectorGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroups: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector group.'),
        ),
        VoiceConnectorItems: v.optional(
          v.pipe(
            v.array(VoiceConnectorItemSchema),
            v.description('The Amazon Chime Voice Connectors to route inbound calls to.'),
          ),
        ),
      }),
    )
    .output(CreateVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetVoiceConnectorGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(
      v.object({
        voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector group.'),
        ),
        VoiceConnectorItems: v.pipe(
          v.array(VoiceConnectorItemSchema),
          v.description('The <code>VoiceConnectorItems</code> to associate with the group.'),
        ),
      }),
    )
    .output(UpdateVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      v.object({
        voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('disassociate-phone-numbers'),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
