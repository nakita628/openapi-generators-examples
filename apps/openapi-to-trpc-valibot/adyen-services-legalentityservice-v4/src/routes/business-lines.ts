import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(BusinessLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessLinesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBusinessLinesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        industryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
            ),
          ),
        ),
        industryCodeDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the industry code.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        salesChannels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
            ),
          ),
        ),
        sourceOfFunds: v.optional(
          v.pipe(
            SourceOfFundsSchema,
            v.description(
              "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
            ),
          ),
        ),
        webData: v.optional(
          v.pipe(
            v.array(WebDataSchema),
            v.description(
              "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
            ),
          ),
        ),
        webDataExemption: v.optional(
          v.pipe(
            WebDataExemptionSchema,
            v.description('The reason why the web data is not provided.'),
          ),
        ),
      }),
    )
    .output(BusinessLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
