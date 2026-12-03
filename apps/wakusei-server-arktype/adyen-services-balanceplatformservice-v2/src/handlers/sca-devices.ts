import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BeginScaDeviceRegistrationRequestSchema,
  BeginScaDeviceRegistrationResponseSchema,
  FinishScaDeviceRegistrationResponseSchema,
  ScaEntitySchema,
  SubmitScaAssociationResponseSchema,
} from '../components'

export const postScaDevices = os
  .route({
    method: 'POST',
    path: '/scaDevices',
    tags: ['SCA device management'],
    summary: 'Begin SCA device registration',
    description:
      'Begins the registration process for a new Strong Customer Authentication (SCA) device.',
    successStatus: 201,
    successDescription:
      "Created - A device resource is created. The initial step of registration is complete, but the device isn't ready for use.",
  })
  .input(BeginScaDeviceRegistrationRequestSchema)
  .output(BeginScaDeviceRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScaDevicesDeviceId = os
  .route({
    method: 'DELETE',
    path: '/scaDevices/{deviceId}',
    tags: ['SCA device management'],
    summary: 'Delete an SCA device',
    description: 'Deletes a Strong Customer Authentication (SCA) device.',
    successStatus: 204,
    successDescription: 'No Content - The device was deleted successfully.',
  })
  .input(
    type({
      deviceId: type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScaDevicesDeviceId = os
  .route({
    method: 'PATCH',
    path: '/scaDevices/{deviceId}',
    tags: ['SCA device management'],
    summary: 'Finish registration process for a SCA device',
    description:
      'Finishes the registration process for a new Strong Customer Authentication (SCA) device.',
    successDescription: 'OK - Device registration was completed successfully.',
  })
  .input(
    type({
      deviceId: type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
      sdkOutput: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
        .describe(
          "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
        ),
    }),
  )
  .output(FinishScaDeviceRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScaDevicesDeviceIdScaAssociations = os
  .route({
    method: 'POST',
    path: '/scaDevices/{deviceId}/scaAssociations',
    tags: ['SCA device management'],
    summary: 'Create a new SCA association for a device',
    description:
      'Creates an association between an SCA-enabled device and an entity, such as an account holder. This action does not guarantee the association is immediately ready for use; its status may be `pendingApproval` if the account holder has existing devices. If the entity is configured to allow only a single associated device and single-device replacement is enabled for your account, the new association immediately replaces the existing one: its status is `active` and the previously associated device is no longer associated.',
    successStatus: 201,
    successDescription: 'Created - Association created.',
  })
  .input(
    type({
      deviceId: type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
      entities: type(type(ScaEntitySchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe('The list of entities to be associated.'),
    }),
  )
  .output(SubmitScaAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
