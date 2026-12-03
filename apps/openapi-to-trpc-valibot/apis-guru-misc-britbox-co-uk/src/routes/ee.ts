import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eeRouter = t.router({
  postEeMsisdn: t.procedure
    .input(
      v.object({
        lang: v.optional(v.string()),
        eeProductId: v.pipe(v.string(), v.description('Product id from /ee/offers')),
        msisdn: v.pipe(v.string(), v.description('The validated msisdn.')),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
        trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEeOffers: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        accessToken: v.pipe(
          v.string(),
          v.description('EE API authorization Token received from GET /ee/token/create.'),
        ),
        msisdn: v.pipe(v.string(), v.description('The msisdn.')),
        trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader.'))),
      }),
    )
    .output(EeOffersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEePin: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        accessToken: v.pipe(
          v.string(),
          v.description('EE API authorization Token received from GET /ee/token/create.'),
        ),
        msisdn: v.pipe(v.string(), v.description('The msisdn.')),
        trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader'))),
      }),
    )
    .output(EeCreatePinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEePin: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        accessToken: v.pipe(
          v.string(),
          v.description('EE API authorization Token received from GET /ee/token/create.'),
        ),
        pin: v.pipe(v.string(), v.description('The pin entered by a user. 6 digits')),
        pinReference: v.pipe(v.string(), v.description('The pinReference.')),
        trackingHeader: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
            ),
          ),
        ),
      }),
    )
    .output(EeValidatePinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlans: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(EePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlansId: t.procedure
    .input(v.object({ id: v.string(), lang: v.optional(v.string()) }))
    .output(EePlanListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEeTokenCreate: t.procedure.output(EeCreateTokenResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
