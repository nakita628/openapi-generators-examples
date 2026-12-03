import { os } from '@orpc/server'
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

export const getRegisteredDevices = os
  .route({
    method: 'GET',
    path: '/registeredDevices',
    tags: ['Manage SCA devices'],
    summary: 'Get a list of registered SCA devices',
    description:
      'Get a paginated list of the SCA devices you have currently registered for a specific payment instrument.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      paymentInstrumentId: z.string(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(SearchRegisteredDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegisteredDevices = os
  .route({
    method: 'POST',
    path: '/registeredDevices',
    tags: ['Manage SCA devices'],
    summary: 'Initiate the registration of an SCA device',
    description:
      "Initiates the registration of a user's device for Strong Customer Authentication (SCA). You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nFor a successful request, the device must be eligible for SCA.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(RegisterSCARequestSchema)
  .output(RegisterSCAResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegisteredDevicesDeviceIdAssociations = os
  .route({
    method: 'POST',
    path: '/registeredDevices/{deviceId}/associations',
    tags: ['Manage SCA devices'],
    summary: 'Initiate an association between an SCA device and a resource',
    description:
      "Initiates an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).",
    successDescription: 'OK - the request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRegisteredDevicesDeviceIdAssociations = os
  .route({
    method: 'PATCH',
    path: '/registeredDevices/{deviceId}/associations',
    tags: ['Manage SCA devices'],
    summary: 'Complete an association between an SCA device and a resource',
    description:
      "Completes an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nTo complete the association, this endpoint validates the authentication data of the registered device.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      deviceId: z.string(),
      ids: z
        .array(z.string())
        .meta({
          description:
            'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
        }),
      strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema,
      type: z
        .literal('PaymentInstrument')
        .meta({
          description:
            'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
        }),
    }),
  )
  .output(AssociationFinaliseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegisteredDevicesId = os
  .route({
    method: 'DELETE',
    path: '/registeredDevices/{id}',
    tags: ['Manage SCA devices'],
    summary: 'Delete a registration of an SCA device',
    description:
      'Deletes an SCA device from the list of registered devices of a specific payment instrument.',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(z.object({ id: z.string(), paymentInstrumentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRegisteredDevicesId = os
  .route({
    method: 'PATCH',
    path: '/registeredDevices/{id}',
    tags: ['Manage SCA devices'],
    summary: 'Complete the registration of an SCA device',
    description:
      'Completes the registration of an SCA device by validating the authentication data of the device. You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk).\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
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
      strongCustomerAuthentication: DelegatedAuthenticationDataSchema,
    }),
  )
  .output(RegisterSCAFinalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
