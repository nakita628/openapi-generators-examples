import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../components'

const t = initTRPC.create()

export const chromeRouter = t.router({
  postChromeHtml: t.procedure
    .input(ChromeHtmlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChromeUrl: t.procedure
    .input(v.object({ url: v.string(), output: v.optional(v.string()) }))
    .output(ApiResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChromeUrl: t.procedure
    .input(ChromeUrlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
