import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeviceSchema,
  DuoDeviceRequestSchema,
  DuoDeviceSchema,
  EmailDeviceRequestSchema,
  EmailDeviceSchema,
  GoogleEndpointDeviceRequestSchema,
  GoogleEndpointDeviceSchema,
  PaginatedDuoDeviceListSchema,
  PaginatedEmailDeviceListSchema,
  PaginatedGoogleEndpointDeviceListSchema,
  PaginatedSMSDeviceListSchema,
  PaginatedStaticDeviceListSchema,
  PaginatedTOTPDeviceListSchema,
  PaginatedWebAuthnDeviceListSchema,
  SMSDeviceRequestSchema,
  SMSDeviceSchema,
  StaticDeviceRequestSchema,
  StaticDeviceSchema,
  TOTPDeviceRequestSchema,
  TOTPDeviceSchema,
  UsedBySchema,
  WebAuthnDeviceRequestSchema,
  WebAuthnDeviceSchema,
} from '../components'

const t = initTRPC.create()

export const authenticatorsRouter = t.router({
  getAuthenticatorsAdminAll: t.procedure
    .input(z.object({ user: z.int().exactOptional() }))
    .output(z.array(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminDuo: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDuoDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminDuo: t.procedure
    .input(DuoDeviceRequestSchema)
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminDuoId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DuoDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminDuoId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminDuoId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminDuoId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEmail: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEmailDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminEmail: t.procedure
    .input(EmailDeviceRequestSchema)
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEmailId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EmailDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminEmailId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminEmailId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminEmailId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEndpoint: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleEndpointDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminEndpoint: t.procedure
    .input(GoogleEndpointDeviceRequestSchema)
    .output(GoogleEndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEndpointUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(GoogleEndpointDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminEndpointUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(GoogleEndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminEndpointUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorsAdminEndpointUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(GoogleEndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminSms: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSMSDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminSms: t.procedure
    .input(SMSDeviceRequestSchema)
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminSmsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SMSDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminSmsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminSmsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminSmsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminStatic: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedStaticDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminStatic: t.procedure
    .input(StaticDeviceRequestSchema)
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminStaticId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(StaticDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminStaticId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminStaticId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminStaticId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminTotp: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTOTPDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminTotp: t.procedure
    .input(TOTPDeviceRequestSchema)
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminTotpId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TOTPDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminTotpId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminTotpId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminTotpId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminWebauthn: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedWebAuthnDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminWebauthn: t.procedure
    .input(WebAuthnDeviceRequestSchema)
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminWebauthnId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WebAuthnDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminWebauthnId: t.procedure
    .input(z.object({ id: z.int(), name: z.string().min(1).max(200) }))
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminWebauthnId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminWebauthnId: t.procedure
    .input(z.object({ id: z.int(), name: z.string().min(1).max(200).exactOptional() }))
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAll: t.procedure.output(z.array(DeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthenticatorsDuo: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDuoDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsDuoId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DuoDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsDuoId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsDuoId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsDuoId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsDuoIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEmail: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEmailDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEmailId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EmailDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsEmailId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsEmailId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsEmailId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEmailIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEndpoint: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleEndpointDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEndpointUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(GoogleEndpointDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEndpointUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsPasswordIdLock: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthenticatorsPasswordIdUnlock: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthenticatorsSms: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSMSDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsSmsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SMSDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsSmsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsSmsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsSmsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsSmsIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsStatic: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedStaticDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsStaticId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(StaticDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsStaticId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsStaticId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsStaticId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsStaticIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsTotp: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTOTPDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsTotpId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TOTPDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsTotpId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsTotpId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsTotpId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsTotpIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsWebauthn: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedWebAuthnDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsWebauthnId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WebAuthnDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsWebauthnId: t.procedure
    .input(z.object({ id: z.int(), name: z.string().min(1).max(200) }))
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsWebauthnId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsWebauthnId: t.procedure
    .input(z.object({ id: z.int(), name: z.string().min(1).max(200).exactOptional() }))
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsWebauthnIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
