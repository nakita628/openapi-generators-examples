import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        voiceConnectorGroupId: z.string().regex(/.*\S.*/),
        operation: z.literal('associate-phone-numbers'),
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
        ForceAssociate: z
          .boolean()
          .meta({
            description:
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          })
          .exactOptional(),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroups: t.procedure
    .input(
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVoiceConnectorGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroups: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
        VoiceConnectorItems: z
          .array(VoiceConnectorItemSchema)
          .meta({ description: 'The Amazon Chime Voice Connectors to route inbound calls to.' })
          .exactOptional(),
      }),
    )
    .output(CreateVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }))
    .output(GetVoiceConnectorGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(
      z.object({
        voiceConnectorGroupId: z.string().regex(/.*\S.*/),
        Name: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
        VoiceConnectorItems: z
          .array(VoiceConnectorItemSchema)
          .meta({
            description: 'The <code>VoiceConnectorItems</code> to associate with the group.',
          }),
      }),
    )
    .output(UpdateVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorGroupsVoiceConnectorGroupId: t.procedure
    .input(z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      z.object({
        voiceConnectorGroupId: z.string().regex(/.*\S.*/),
        operation: z.literal('disassociate-phone-numbers'),
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
