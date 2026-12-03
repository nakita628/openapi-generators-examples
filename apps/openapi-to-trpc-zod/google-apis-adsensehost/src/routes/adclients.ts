import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdClientSchema,
  AdClientsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelSchema,
  UrlChannelsSchema,
} from '../components'

const t = initTRPC.create()

export const adclientsRouter = t.router({
  getAdclients: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
      }),
    )
    .output(AdClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Code of this custom channel, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#customChannel')
          .meta({
            description: 'Kind of resource this is, in this case adsensehost#customChannel.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
      }),
    )
    .output(CustomChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Code of this custom channel, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#customChannel')
          .meta({
            description: 'Kind of resource this is, in this case adsensehost#customChannel.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
      }),
    )
    .output(CustomChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        customChannelId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Code of this custom channel, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#customChannel')
          .meta({
            description: 'Kind of resource this is, in this case adsensehost#customChannel.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
      }),
    )
    .output(CustomChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannelsCustomChannelId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        customChannelId: z.string(),
      }),
    )
    .output(CustomChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdclientsAdClientIdCustomchannelsCustomChannelId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        customChannelId: z.string(),
      }),
    )
    .output(CustomChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdUrlchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(UrlChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdclientsAdClientIdUrlchannels: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#urlChannel')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#urlChannel.' })
          .exactOptional(),
        urlPattern: z
          .string()
          .meta({
            description:
              'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
          })
          .exactOptional(),
      }),
    )
    .output(UrlChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdclientsAdClientIdUrlchannelsUrlChannelId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adClientId: z.string(),
        urlChannelId: z.string(),
      }),
    )
    .output(UrlChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
