import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV2ControllerDebuggeesRegister: oc
    .route({
      method: 'POST',
      path: '/v2/controller/debuggees/register',
      tags: ['controller'],
      description:
        'Registers the debuggee with the controller service. All agents attached to the same application must call this method with exactly the same request content to get back the same stable `debuggee_id`. Agents should call this method again whenever `google.rpc.Code.NOT_FOUND` is returned from any controller method. This protocol allows the controller service to disable debuggees, recover from data loss, or change the `debuggee_id` format. Agents must handle `debuggee_id` value changing upon re-registration.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debuggee: DebuggeeSchema.exactOptional(),
      }),
    )
    .output(RegisterDebuggeeResponseSchema),
  getV2ControllerDebuggeesDebuggeeIdBreakpoints: oc
    .route({
      method: 'GET',
      path: '/v2/controller/debuggees/{debuggeeId}/breakpoints',
      tags: ['controller'],
      description:
        "Returns the list of all active breakpoints for the debuggee. The breakpoint specification (`location`, `condition`, and `expressions` fields) is semantically immutable, although the field values may change. For example, an agent may update the location line number to reflect the actual line where the breakpoint was set, but this doesn't change the breakpoint semantics. This means that an agent does not need to check if a breakpoint has changed when it encounters the same breakpoint on a successive call. Moreover, an agent should remember the breakpoints that are completed until the controller removes them from the active list to avoid setting those breakpoints again.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        debuggeeId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agentId: z.string().exactOptional(),
        successOnTimeout: z.stringbool().exactOptional(),
        waitToken: z.string().exactOptional(),
      }),
    )
    .output(ListActiveBreakpointsResponseSchema),
  putV2ControllerDebuggeesDebuggeeIdBreakpointsId: oc
    .route({
      method: 'PUT',
      path: '/v2/controller/debuggees/{debuggeeId}/breakpoints/{id}',
      tags: ['controller'],
      description:
        'Updates the breakpoint state or mutable fields. The entire Breakpoint message must be sent back to the controller service. Updates to active breakpoint fields are only allowed if the new value does not change the breakpoint specification. Updates to the `location`, `condition` and `expressions` fields should not alter the breakpoint semantics. These may only make changes such as canonicalizing a value or snapping the location to the correct line of code.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        debuggeeId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        breakpoint: BreakpointSchema.exactOptional(),
      }),
    )
    .output(UpdateActiveBreakpointResponseSchema),
  getV2DebuggerDebuggees: oc
    .route({
      method: 'GET',
      path: '/v2/debugger/debuggees',
      tags: ['debugger'],
      description: 'Lists all the debuggees that the user has access to.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        clientVersion: z.string().exactOptional(),
        includeInactive: z.stringbool().exactOptional(),
        project: z.string().exactOptional(),
      }),
    )
    .output(ListDebuggeesResponseSchema),
  getV2DebuggerDebuggeesDebuggeeIdBreakpoints: oc
    .route({
      method: 'GET',
      path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints',
      tags: ['debugger'],
      description: 'Lists all breakpoints for the debuggee.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        debuggeeId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'action.value': z.enum(['CAPTURE', 'LOG']).exactOptional(),
        clientVersion: z.string().exactOptional(),
        includeAllUsers: z.stringbool().exactOptional(),
        includeInactive: z.stringbool().exactOptional(),
        stripResults: z.stringbool().exactOptional(),
        waitToken: z.string().exactOptional(),
      }),
    )
    .output(ListBreakpointsResponseSchema),
  postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet: oc
    .route({
      method: 'POST',
      path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints/set',
      tags: ['debugger'],
      description: 'Sets the breakpoint to the debuggee.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        debuggeeId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        location: SourceLocationSchema.exactOptional(),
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
        status: StatusMessageSchema.exactOptional(),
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
    .output(SetBreakpointResponseSchema),
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: oc
    .route({
      method: 'GET',
      path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}',
      tags: ['debugger'],
      description: 'Gets breakpoint information.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        debuggeeId: z.string(),
        breakpointId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        clientVersion: z.string().exactOptional(),
      }),
    )
    .output(GetBreakpointResponseSchema),
  deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: oc
    .route({
      method: 'DELETE',
      path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}',
      tags: ['debugger'],
      description: 'Deletes the breakpoint from the debuggee.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        debuggeeId: z.string(),
        breakpointId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        clientVersion: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
}
