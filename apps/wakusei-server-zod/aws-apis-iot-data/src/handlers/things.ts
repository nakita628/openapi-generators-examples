import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeleteThingShadowResponseSchema,
  GetThingShadowResponseSchema,
  UpdateThingShadowResponseSchema,
} from '../components'

export const getThingsThingNameShadow = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/shadow',
    description:
      '<p>Gets the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_GetThingShadow.html">GetThingShadow</a> in the IoT Developer Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      name: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
    }),
  )
  .output(GetThingShadowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingsThingNameShadow = os
  .route({
    method: 'POST',
    path: '/things/{thingName}/shadow',
    description:
      '<p>Updates the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_UpdateThingShadow.html">UpdateThingShadow</a> in the IoT Developer Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      name: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      payload: z.string().meta({ description: 'The state information, in JSON format.' }),
    }),
  )
  .output(UpdateThingShadowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThingsThingNameShadow = os
  .route({
    method: 'DELETE',
    path: '/things/{thingName}/shadow',
    description:
      '<p>Deletes the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_DeleteThingShadow.html">DeleteThingShadow</a> in the IoT Developer Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      name: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
    }),
  )
  .output(DeleteThingShadowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
