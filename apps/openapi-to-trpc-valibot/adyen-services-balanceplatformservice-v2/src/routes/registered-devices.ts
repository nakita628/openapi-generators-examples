import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        paymentInstrumentId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
      v.object({
        deviceId: v.string(),
        ids: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          ),
        ),
        type: v.pipe(
          v.literal('PaymentInstrument'),
          v.description(
            'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          ),
        ),
      }),
    )
    .output(AssociationInitiateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesDeviceIdAssociations: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        ids: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
          ),
        ),
        strongCustomerAuthentication: v.pipe(
          AssociationDelegatedAuthenticationDataSchema,
          v.description(
            'Contains authentication information required to associate the resource with the SCA device.',
          ),
        ),
        type: v.pipe(
          v.literal('PaymentInstrument'),
          v.description(
            'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
          ),
        ),
      }),
    )
    .output(AssociationFinaliseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegisteredDevicesId: t.procedure
    .input(v.object({ id: v.string(), paymentInstrumentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegisteredDevicesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
            ),
          ),
        ),
        paymentInstrumentId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the payment instrument for which you are registering the SCA device.',
          ),
        ),
        strongCustomerAuthentication: v.pipe(
          DelegatedAuthenticationDataSchema,
          v.description('Contains information required to register the SCA device.'),
        ),
      }),
    )
    .output(RegisterSCAFinalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
