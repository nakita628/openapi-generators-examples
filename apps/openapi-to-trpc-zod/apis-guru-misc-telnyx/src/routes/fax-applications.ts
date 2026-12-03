import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateFaxApplicationRequestSchema,
  FaxApplicationSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  WebhookEventFailoverUrlSchema,
  WebhookEventUrlSchema,
  WebhookTimeoutSecsSchema,
} from '../components'

const t = initTRPC.create()

export const faxApplicationsRouter = t.router({
  getFaxApplications: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[application_name][contains]': z.string().default('null').exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FaxApplicationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxApplications: t.procedure
    .input(CreateFaxApplicationRequestSchema)
    .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxApplicationsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxApplicationsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFaxApplicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        active: ConnectionActiveSchema.exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        application_name: ApplicationNameSchema,
        inbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            sip_subdomain: z
              .string()
              .meta({
                description:
                  'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
                examples: ['example'],
              })
              .exactOptional(),
            sip_subdomain_receive_settings: z
              .enum(['only_my_connections', 'from_anyone'])
              .default('from_anyone')
              .meta({
                description:
                  'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
                examples: ['only_my_connections'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        outbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
          })
          .exactOptional(),
        webhook_event_failover_url: WebhookEventFailoverUrlSchema.exactOptional(),
        webhook_event_url: WebhookEventUrlSchema,
        webhook_timeout_secs: WebhookTimeoutSecsSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
