import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postV2ControllerDebuggeesRegister = os
  .route({
    method: 'POST',
    path: '/v2/controller/debuggees/register',
    tags: ['controller'],
    description:
      'Registers the debuggee with the controller service. All agents attached to the same application must call this method with exactly the same request content to get back the same stable `debuggee_id`. Agents should call this method again whenever `google.rpc.Code.NOT_FOUND` is returned from any controller method. This protocol allows the controller service to disable debuggees, recover from data loss, or change the `debuggee_id` format. Agents must handle `debuggee_id` value changing upon re-registration.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'debuggee?': DebuggeeSchema,
    }),
  )
  .output(RegisterDebuggeeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ControllerDebuggeesDebuggeeIdBreakpoints = os
  .route({
    method: 'GET',
    path: '/v2/controller/debuggees/{debuggeeId}/breakpoints',
    tags: ['controller'],
    description:
      "Returns the list of all active breakpoints for the debuggee. The breakpoint specification (`location`, `condition`, and `expressions` fields) is semantically immutable, although the field values may change. For example, an agent may update the location line number to reflect the actual line where the breakpoint was set, but this doesn't change the breakpoint semantics. This means that an agent does not need to check if a breakpoint has changed when it encounters the same breakpoint on a successive call. Moreover, an agent should remember the breakpoints that are completed until the controller removes them from the active list to avoid setting those breakpoints again.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      debuggeeId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'agentId?': type('string'),
      'successOnTimeout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitToken?': type('string'),
    }),
  )
  .output(ListActiveBreakpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ControllerDebuggeesDebuggeeIdBreakpointsId = os
  .route({
    method: 'PUT',
    path: '/v2/controller/debuggees/{debuggeeId}/breakpoints/{id}',
    tags: ['controller'],
    description:
      'Updates the breakpoint state or mutable fields. The entire Breakpoint message must be sent back to the controller service. Updates to active breakpoint fields are only allowed if the new value does not change the breakpoint specification. Updates to the `location`, `condition` and `expressions` fields should not alter the breakpoint semantics. These may only make changes such as canonicalizing a value or snapping the location to the correct line of code.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      debuggeeId: type('string'),
      id: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'breakpoint?': BreakpointSchema,
    }),
  )
  .output(UpdateActiveBreakpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DebuggerDebuggees = os
  .route({
    method: 'GET',
    path: '/v2/debugger/debuggees',
    tags: ['debugger'],
    description: 'Lists all the debuggees that the user has access to.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientVersion?': type('string'),
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'project?': type('string'),
    }),
  )
  .output(ListDebuggeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DebuggerDebuggeesDebuggeeIdBreakpoints = os
  .route({
    method: 'GET',
    path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints',
    tags: ['debugger'],
    description: 'Lists all breakpoints for the debuggee.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      debuggeeId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'action.value?': type("'CAPTURE' | 'LOG'"),
      'clientVersion?': type('string'),
      'includeAllUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripResults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitToken?': type('string'),
    }),
  )
  .output(ListBreakpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet = os
  .route({
    method: 'POST',
    path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints/set',
    tags: ['debugger'],
    description: 'Sets the breakpoint to the debuggee.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      debuggeeId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'canaryOption?': type(
        "'CANARY_OPTION_UNSPECIFIED' | 'CANARY_OPTION_TRY_ENABLE' | 'CANARY_OPTION_TRY_DISABLE'",
      ),
      'clientVersion?': type('string'),
      'action?': type("'CAPTURE' | 'LOG'").describe(
        'Action that the agent should perform when the code at the breakpoint location is hit.',
      ),
      'canaryExpireTime?': type('string').describe(
        'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
      ),
      'condition?': type('string').describe(
        'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
      ),
      'createTime?': type('string').describe(
        'Time this breakpoint was created by the server in seconds resolution.',
      ),
      'evaluatedExpressions?': type(VariableSchema)
        .array()
        .describe(
          'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
        ),
      'expressions?': type('string[]').describe(
        'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
      ),
      'finalTime?': type('string').describe(
        'Time this breakpoint was finalized as seen by the server in seconds resolution.',
      ),
      'id?': type('string').describe('Breakpoint identifier, unique in the scope of the debuggee.'),
      'isFinalState?': type('boolean').describe(
        'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
      ),
      'location?': SourceLocationSchema,
      'logLevel?': type("'INFO' | 'WARNING' | 'ERROR'").describe(
        'Indicates the severity of the log. Only relevant when action is `LOG`.',
      ),
      'logMessageFormat?': type('string').describe(
        'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
      ),
      'stackFrames?': type(StackFrameSchema)
        .array()
        .describe(
          'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
        ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'STATE_CANARY_PENDING_AGENTS' | 'STATE_CANARY_ACTIVE' | 'STATE_ROLLING_TO_ALL' | 'STATE_IS_FINAL'",
      ).describe('The current state of the breakpoint.'),
      'status?': StatusMessageSchema,
      'userEmail?': type('string').describe(
        'E-mail address of the user that created this breakpoint',
      ),
      'variableTable?': type(VariableSchema)
        .array()
        .describe(
          'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
        ),
    }),
  )
  .output(SetBreakpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId = os
  .route({
    method: 'GET',
    path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}',
    tags: ['debugger'],
    description: 'Gets breakpoint information.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      debuggeeId: type('string'),
      breakpointId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientVersion?': type('string'),
    }),
  )
  .output(GetBreakpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId = os
  .route({
    method: 'DELETE',
    path: '/v2/debugger/debuggees/{debuggeeId}/breakpoints/{breakpointId}',
    tags: ['debugger'],
    description: 'Deletes the breakpoint from the debuggee.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      debuggeeId: type('string'),
      breakpointId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientVersion?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
