import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateTexmlApplicationRequestSchema,
  DtmfTypeSchema,
  FirstCommandTimeoutSchema,
  FirstCommandTimeoutSecsSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  TexmlApplicationSchema,
} from '../components'

const t = initTRPC.create()

export const texmlApplicationsRouter = t.router({
  getTexmlApplications: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[friendly_name][contains]': z.string().default('null').exactOptional(),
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
        data: z.array(TexmlApplicationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTexmlApplications: t.procedure
    .input(CreateTexmlApplicationRequestSchema)
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTexmlApplicationsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTexmlApplicationsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTexmlApplicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        active: ConnectionActiveSchema.exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        dtmf_type: DtmfTypeSchema.exactOptional(),
        first_command_timeout: FirstCommandTimeoutSchema.exactOptional(),
        first_command_timeout_secs: FirstCommandTimeoutSecsSchema.exactOptional(),
        friendly_name: ApplicationNameSchema,
        inbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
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
                  'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
          })
          .exactOptional(),
        status_callback: z
          .url()
          .meta({
            description:
              'URL for Telnyx to send requests to containing information about call progress events.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        status_callback_method: z
          .enum(['get', 'post'])
          .default('post')
          .meta({
            description:
              'HTTP request method Telnyx should use when requesting the status_callback URL.',
            examples: ['get'],
          })
          .exactOptional(),
        voice_fallback_url: z
          .url()
          .meta({
            description:
              'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
            examples: ['https://fallback.example.com'],
          })
          .exactOptional(),
        voice_method: z
          .enum(['get', 'post'])
          .default('post')
          .meta({
            description:
              "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
            examples: ['get'],
          })
          .exactOptional(),
        voice_url: z
          .url()
          .meta({
            description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
            examples: ['https://example.com'],
          }),
      }),
    )
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
