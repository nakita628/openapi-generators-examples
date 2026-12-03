import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ControlMappingSourceSchema,
  CreateControlMappingSourceSchema,
  CreateControlResponseSchema,
  DeleteControlResponseSchema,
  GetControlResponseSchema,
  TagValueSchema,
  UpdateControlResponseSchema,
} from '../components'

export const postControls = os
  .route({
    method: 'POST',
    path: '/controls',
    description: ' Creates a new custom control in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/^[^\\]*$/)
        .min(1)
        .max(300)
        .meta({ description: ' The name of the control. ' }),
      description: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(1000)
        .meta({ description: ' The description of the control. ' })
        .exactOptional(),
      testingInformation: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(1000)
        .meta({ description: ' The steps to follow to determine if the control is satisfied. ' })
        .exactOptional(),
      actionPlanTitle: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(300)
        .meta({ description: ' The title of the action plan for remediating the control. ' })
        .exactOptional(),
      actionPlanInstructions: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(1000)
        .meta({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        })
        .exactOptional(),
      controlMappingSources: z
        .array(CreateControlMappingSourceSchema)
        .min(1)
        .meta({ description: ' The data mapping sources for the control. ' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: ' The tags that are associated with the control. ' })
        .exactOptional(),
    }),
  )
  .output(CreateControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getControlsControlId = os
  .route({
    method: 'GET',
    path: '/controls/{controlId}',
    description: ' Returns a control from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      controlId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
  )
  .output(GetControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putControlsControlId = os
  .route({
    method: 'PUT',
    path: '/controls/{controlId}',
    description: ' Updates a custom control in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      controlId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      name: z
        .string()
        .regex(/^[^\\]*$/)
        .min(1)
        .max(300)
        .meta({ description: ' The name of the updated control. ' }),
      description: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(1000)
        .meta({ description: ' The optional description of the control. ' })
        .exactOptional(),
      testingInformation: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(1000)
        .meta({
          description: ' The steps that you should follow to determine if the control is met. ',
        })
        .exactOptional(),
      actionPlanTitle: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(300)
        .meta({ description: ' The title of the action plan for remediating the control. ' })
        .exactOptional(),
      actionPlanInstructions: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(1000)
        .meta({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        })
        .exactOptional(),
      controlMappingSources: z
        .array(ControlMappingSourceSchema)
        .min(1)
        .meta({ description: ' The data mapping sources for the control. ' }),
    }),
  )
  .output(UpdateControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteControlsControlId = os
  .route({
    method: 'DELETE',
    path: '/controls/{controlId}',
    description: ' Deletes a custom control in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      controlId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
  )
  .output(DeleteControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
