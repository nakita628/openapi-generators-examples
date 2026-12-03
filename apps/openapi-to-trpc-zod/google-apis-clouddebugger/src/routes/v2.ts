import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BreakpointSchema,
  DebuggeeSchema,
  EmptySchema,
  GetBreakpointResponseSchema,
  ListActiveBreakpointsResponseSchema,
  ListBreakpointsResponseSchema,
  ListDebuggeesResponseSchema,
  RegisterDebuggeeResponseSchema,
  SetBreakpointResponseSchema,
  SourceLocationSchema,
  StackFrameSchema,
  StatusMessageSchema,
  UpdateActiveBreakpointResponseSchema,
  VariableSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ControllerDebuggeesRegister: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggee: DebuggeeSchema.meta({
          description:
            'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
        }).exactOptional(),
      }),
    )
    .output(RegisterDebuggeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ControllerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggeeId: z.string(),
        agentId: z.string().exactOptional(),
        successOnTimeout: z.boolean().exactOptional(),
        waitToken: z.string().exactOptional(),
      }),
    )
    .output(ListActiveBreakpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ControllerDebuggeesDebuggeeIdBreakpointsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggeeId: z.string(),
        id: z.string(),
        breakpoint: BreakpointSchema.meta({
          description:
            'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
        }).exactOptional(),
      }),
    )
    .output(UpdateActiveBreakpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggees: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        clientVersion: z.string().exactOptional(),
        includeInactive: z.boolean().exactOptional(),
        project: z.string().exactOptional(),
      }),
    )
    .output(ListDebuggeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggeeId: z.string(),
        'action.value': z.enum(['CAPTURE', 'LOG']).exactOptional(),
        clientVersion: z.string().exactOptional(),
        includeAllUsers: z.boolean().exactOptional(),
        includeInactive: z.boolean().exactOptional(),
        stripResults: z.boolean().exactOptional(),
        waitToken: z.string().exactOptional(),
      }),
    )
    .output(ListBreakpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggeeId: z.string(),
        canaryOption: z
          .enum([
            'CANARY_OPTION_UNSPECIFIED',
            'CANARY_OPTION_TRY_ENABLE',
            'CANARY_OPTION_TRY_DISABLE',
          ])
          .exactOptional(),
        clientVersion: z.string().exactOptional(),
        action: z
          .enum(['CAPTURE', 'LOG'])
          .meta({
            description:
              'Action that the agent should perform when the code at the breakpoint location is hit.',
          })
          .exactOptional(),
        canaryExpireTime: z
          .string()
          .meta({
            description:
              'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
          })
          .exactOptional(),
        condition: z
          .string()
          .meta({
            description:
              'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Time this breakpoint was created by the server in seconds resolution.',
          })
          .exactOptional(),
        evaluatedExpressions: z
          .array(VariableSchema)
          .meta({
            description:
              'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
          })
          .exactOptional(),
        expressions: z
          .array(z.string())
          .meta({
            description:
              'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
          })
          .exactOptional(),
        finalTime: z
          .string()
          .meta({
            description:
              'Time this breakpoint was finalized as seen by the server in seconds resolution.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Breakpoint identifier, unique in the scope of the debuggee.' })
          .exactOptional(),
        isFinalState: z
          .boolean()
          .meta({
            description:
              'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
          })
          .exactOptional(),
        location: SourceLocationSchema.meta({
          description: 'Breakpoint source location.',
        }).exactOptional(),
        logLevel: z
          .enum(['INFO', 'WARNING', 'ERROR'])
          .meta({
            description: 'Indicates the severity of the log. Only relevant when action is `LOG`.',
          })
          .exactOptional(),
        logMessageFormat: z
          .string()
          .meta({
            description:
              'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
          })
          .exactOptional(),
        stackFrames: z
          .array(StackFrameSchema)
          .meta({
            description:
              'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_CANARY_PENDING_AGENTS',
            'STATE_CANARY_ACTIVE',
            'STATE_ROLLING_TO_ALL',
            'STATE_IS_FINAL',
          ])
          .meta({ description: 'The current state of the breakpoint.' })
          .exactOptional(),
        status: StatusMessageSchema.meta({
          description:
            'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
        }).exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'E-mail address of the user that created this breakpoint' })
          .exactOptional(),
        variableTable: z
          .array(VariableSchema)
          .meta({
            description:
              'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
          })
          .exactOptional(),
      }),
    )
    .output(SetBreakpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggeeId: z.string(),
        breakpointId: z.string(),
        clientVersion: z.string().exactOptional(),
      }),
    )
    .output(GetBreakpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggeeId: z.string(),
        breakpointId: z.string(),
        clientVersion: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
