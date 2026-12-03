import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelsSchema,
} from '../components'

const t = initTRPC.create()

export const adclientsRouter = t.router({
  getAdclients: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.picklist(['csv', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
          pageToken: v.string(),
        }),
      ),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunits: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        includeInactive: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        adUnitId: v.string(),
      }),
    )
    .output(AdUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        adUnitId: v.string(),
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunitsAdUnitIdCustomchannels: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        adUnitId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannelsCustomChannelId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        customChannelId: v.string(),
      }),
    )
    .output(CustomChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        customChannelId: v.string(),
        includeInactive: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdUrlchannels: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        adClientId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(UrlChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
