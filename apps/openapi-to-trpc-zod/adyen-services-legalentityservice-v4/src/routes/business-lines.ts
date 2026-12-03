import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BusinessLineInfoSchema,
  BusinessLineSchema,
  SourceOfFundsSchema,
  WebDataExemptionSchema,
  WebDataSchema,
} from '../components'

const t = initTRPC.create()

export const businessLinesRouter = t.router({
  postBusinessLines: t.procedure
    .input(BusinessLineInfoSchema)
    .output(BusinessLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessLinesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BusinessLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessLinesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBusinessLinesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        industryCode: z
          .string()
          .meta({
            description:
              'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
          })
          .exactOptional(),
        industryCodeDescription: z
          .string()
          .meta({ description: 'The description of the industry code.', readOnly: true })
          .exactOptional(),
        salesChannels: z
          .array(z.string())
          .meta({
            description:
              'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
          })
          .exactOptional(),
        sourceOfFunds: SourceOfFundsSchema.meta({
          description:
            "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
        }).exactOptional(),
        webData: z
          .array(WebDataSchema)
          .meta({
            description:
              "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
          })
          .exactOptional(),
        webDataExemption: WebDataExemptionSchema.meta({
          description: 'The reason why the web data is not provided.',
        }).exactOptional(),
      }),
    )
    .output(BusinessLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
