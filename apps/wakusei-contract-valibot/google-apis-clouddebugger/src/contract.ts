import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggee: v.optional(DebuggeeSchema),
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
      v.object({
        debuggeeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        agentId: v.optional(v.string()),
        successOnTimeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        waitToken: v.optional(v.string()),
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
      v.object({
        debuggeeId: v.string(),
        id: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        breakpoint: v.optional(BreakpointSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
        includeInactive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        project: v.optional(v.string()),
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
      v.object({
        debuggeeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        'action.value': v.optional(v.picklist(['CAPTURE', 'LOG'])),
        clientVersion: v.optional(v.string()),
        includeAllUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeInactive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stripResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        waitToken: v.optional(v.string()),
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
      v.object({
        debuggeeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        canaryOption: v.optional(
          v.picklist([
            'CANARY_OPTION_UNSPECIFIED',
            'CANARY_OPTION_TRY_ENABLE',
            'CANARY_OPTION_TRY_DISABLE',
          ]),
        ),
        clientVersion: v.optional(v.string()),
        action: v.optional(
          v.pipe(
            v.picklist(['CAPTURE', 'LOG']),
            v.description(
              'Action that the agent should perform when the code at the breakpoint location is hit.',
            ),
          ),
        ),
        canaryExpireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
            ),
          ),
        ),
        condition: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Time this breakpoint was created by the server in seconds resolution.'),
          ),
        ),
        evaluatedExpressions: v.optional(
          v.pipe(
            v.array(VariableSchema),
            v.description(
              'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
            ),
          ),
        ),
        expressions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
            ),
          ),
        ),
        finalTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time this breakpoint was finalized as seen by the server in seconds resolution.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Breakpoint identifier, unique in the scope of the debuggee.'),
          ),
        ),
        isFinalState: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
            ),
          ),
        ),
        location: v.optional(SourceLocationSchema),
        logLevel: v.optional(
          v.pipe(
            v.picklist(['INFO', 'WARNING', 'ERROR']),
            v.description('Indicates the severity of the log. Only relevant when action is `LOG`.'),
          ),
        ),
        logMessageFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
            ),
          ),
        ),
        stackFrames: v.optional(
          v.pipe(
            v.array(StackFrameSchema),
            v.description(
              'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_CANARY_PENDING_AGENTS',
              'STATE_CANARY_ACTIVE',
              'STATE_ROLLING_TO_ALL',
              'STATE_IS_FINAL',
            ]),
            v.description('The current state of the breakpoint.'),
          ),
        ),
        status: v.optional(StatusMessageSchema),
        userEmail: v.optional(
          v.pipe(
            v.string(),
            v.description('E-mail address of the user that created this breakpoint'),
          ),
        ),
        variableTable: v.optional(
          v.pipe(
            v.array(VariableSchema),
            v.description(
              'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
            ),
          ),
        ),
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
      v.object({
        debuggeeId: v.string(),
        breakpointId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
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
      v.object({
        debuggeeId: v.string(),
        breakpointId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
}
