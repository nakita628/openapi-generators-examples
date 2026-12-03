import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        lang: z.string().exactOptional(),
        eeProductId: z.string().meta({ description: 'Product id from /ee/offers' }),
        msisdn: z.string().meta({ description: 'The validated msisdn.' }),
        profileToken: z.string().meta({ description: 'The ITV profile token' }),
        trackingHeader: z.string().meta({ description: 'trackingHeader' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEeOffers: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        accessToken: z
          .string()
          .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
        msisdn: z.string().meta({ description: 'The msisdn.' }),
        trackingHeader: z.string().meta({ description: 'trackingHeader.' }).exactOptional(),
      }),
    )
    .output(EeOffersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEePin: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        accessToken: z
          .string()
          .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
        msisdn: z.string().meta({ description: 'The msisdn.' }),
        trackingHeader: z.string().meta({ description: 'trackingHeader' }).exactOptional(),
      }),
    )
    .output(EeCreatePinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEePin: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        accessToken: z
          .string()
          .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
        pin: z.string().meta({ description: 'The pin entered by a user. 6 digits' }),
        pinReference: z.string().meta({ description: 'The pinReference.' }),
        trackingHeader: z
          .string()
          .meta({
            description:
              'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
          })
          .exactOptional(),
      }),
    )
    .output(EeValidatePinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlans: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(EePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlansId: t.procedure
    .input(z.object({ id: z.string(), lang: z.string().exactOptional() }))
    .output(EePlanListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEeTokenCreate: t.procedure.output(EeCreateTokenResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
