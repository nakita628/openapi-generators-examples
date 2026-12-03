import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const controlsRouter = t.router({
  postControls: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getControlsControlId: t.procedure
    .input(
      z.object({
        controlId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(GetControlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putControlsControlId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteControlsControlId: t.procedure
    .input(
      z.object({
        controlId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(DeleteControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
