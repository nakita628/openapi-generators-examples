import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateConnectAttachmentResponseSchema,
  GetConnectAttachmentResponseSchema,
  TagSchema,
  TunnelProtocolSchema,
} from '../components'

export const postConnectAttachments = os
  .route({
    method: 'POST',
    path: '/connect-attachments',
    description:
      '<p>Creates a core network Connect attachment from a specified core network attachment. </p> <p>A core network Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a core network and an appliance. A core network Connect attachment uses an existing VPC attachment as the underlying transport mechanism.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CoreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .meta({
          description: 'The ID of a core network where you want to create the attachment. ',
        }),
      EdgeLocation: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(63)
        .meta({ description: 'The Region where the edge is located.' }),
      TransportAttachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .meta({ description: 'The ID of the attachment between the two connections.' }),
      Options: z
        .object({
          Protocol: z
            .intersection(
              TunnelProtocolSchema,
              z.any().meta({ description: 'The protocol used for the attachment connection.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes a core network Connect attachment options.' }),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The list of key-value tags associated with the request.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with the request.' })
        .exactOptional(),
    }),
  )
  .output(CreateConnectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/connect-attachments/{attachmentId}',
    description: 'Returns information about a core network Connect attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      attachmentId: z
        .string()
        .regex(/^attachment-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(GetConnectAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
