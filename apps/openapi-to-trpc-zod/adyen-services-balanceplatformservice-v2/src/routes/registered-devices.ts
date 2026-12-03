import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociationDelegatedAuthenticationDataSchema,
  AssociationFinaliseResponseSchema,
  AssociationInitiateResponseSchema,
  DelegatedAuthenticationDataSchema,
  RegisterSCAFinalResponseSchema,
  RegisterSCARequestSchema,
  RegisterSCAResponseSchema,
  SearchRegisteredDevicesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const registeredDevicesRouter = t.router({
  getRegisteredDevices: t.procedure
    .input(
      z.object({
        paymentInstrumentId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
    )
    .output(SearchRegisteredDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegisteredDevices: t.procedure
    .input(RegisterSCARequestSchema)
    .output(RegisterSCAResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        ids: z
          .array(z.string())
          .meta({
            description:
              'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          }),
        type: z
          .literal('PaymentInstrument')
          .meta({
            description:
              'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          }),
      }),
    )
    .output(AssociationInitiateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        ids: z
          .array(z.string())
          .meta({
            description:
              'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          }),
        strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema.meta({
          description:
            'Contains authentication information required to associate the resource with the SCA device.',
        }),
        type: z
          .literal('PaymentInstrument')
          .meta({
            description:
              'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          }),
      }),
    )
    .output(AssociationFinaliseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegisteredDevicesId: t.procedure
    .input(z.object({ id: z.string(), paymentInstrumentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
          })
          .exactOptional(),
        paymentInstrumentId: z
          .string()
          .meta({
            description:
              'The unique identifier of the payment instrument for which you are registering the SCA device.',
          }),
        strongCustomerAuthentication: DelegatedAuthenticationDataSchema.meta({
          description: 'Contains information required to register the SCA device.',
        }),
      }),
    )
    .output(RegisterSCAFinalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
