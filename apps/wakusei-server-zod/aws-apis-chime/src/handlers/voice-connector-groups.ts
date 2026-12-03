import { os } from '@orpc/server'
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

export const postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbers = os
  .route({
    method: 'POST',
    path: '/voice-connector-groups/{voiceConnectorGroupId}#operation=associate-phone-numbers',
    description: 'Associates phone numbers with the specified Amazon Chime Voice Connector group.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorGroups = os
  .route({
    method: 'GET',
    path: '/voice-connector-groups',
    description:
      "Lists the Amazon Chime Voice Connector groups for the administrator's AWS account.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      'next-token': z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListVoiceConnectorGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorGroups = os
  .route({
    method: 'POST',
    path: '/voice-connector-groups',
    description:
      "<p>Creates an Amazon Chime Voice Connector group under the administrator's AWS account. You can associate Amazon Chime Voice Connectors with the Amazon Chime Voice Connector group by including <code>VoiceConnectorItems</code> in the request.</p> <p>You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.</p>",
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceConnectorGroupsVoiceConnectorGroupId = os
  .route({
    method: 'GET',
    path: '/voice-connector-groups/{voiceConnectorGroupId}',
    description:
      ' Retrieves details for the specified Amazon Chime Voice Connector group, such as timestamps,name, and associated <code>VoiceConnectorItems</code>.',
    successDescription: 'Success',
  })
  .input(z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }))
  .output(GetVoiceConnectorGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceConnectorGroupsVoiceConnectorGroupId = os
  .route({
    method: 'PUT',
    path: '/voice-connector-groups/{voiceConnectorGroupId}',
    description:
      'Updates details of the specified Amazon Chime Voice Connector group, such as the name and Amazon Chime Voice Connector priority ranking.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
        .meta({ description: 'The <code>VoiceConnectorItems</code> to associate with the group.' }),
    }),
  )
  .output(UpdateVoiceConnectorGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVoiceConnectorGroupsVoiceConnectorGroupId = os
  .route({
    method: 'DELETE',
    path: '/voice-connector-groups/{voiceConnectorGroupId}',
    description:
      'Deletes the specified Amazon Chime Voice Connector group. Any <code>VoiceConnectorItems</code> and phone numbers associated with the group must be removed before it can be deleted.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbers = os
  .route({
    method: 'POST',
    path: '/voice-connector-groups/{voiceConnectorGroupId}#operation=disassociate-phone-numbers',
    description:
      'Disassociates the specified phone numbers from the specified Amazon Chime Voice Connector group.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
