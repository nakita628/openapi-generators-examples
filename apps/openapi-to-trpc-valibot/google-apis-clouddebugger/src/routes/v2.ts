import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ControllerDebuggeesRegister: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          debuggee: v.pipe(
            DebuggeeSchema,
            v.description(
              'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
            ),
          ),
        }),
      ),
    )
    .output(RegisterDebuggeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ControllerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggeeId: v.string(),
        agentId: v.optional(v.string()),
        successOnTimeout: v.optional(v.boolean()),
        waitToken: v.optional(v.string()),
      }),
    )
    .output(ListActiveBreakpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ControllerDebuggeesDebuggeeIdBreakpointsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggeeId: v.string(),
        id: v.string(),
        breakpoint: v.optional(
          v.pipe(
            BreakpointSchema,
            v.description(
              'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateActiveBreakpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggees: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientVersion: v.string(),
          includeInactive: v.boolean(),
          project: v.string(),
        }),
      ),
    )
    .output(ListDebuggeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggeeId: v.string(),
        'action.value': v.optional(v.picklist(['CAPTURE', 'LOG'])),
        clientVersion: v.optional(v.string()),
        includeAllUsers: v.optional(v.boolean()),
        includeInactive: v.optional(v.boolean()),
        stripResults: v.optional(v.boolean()),
        waitToken: v.optional(v.string()),
      }),
    )
    .output(ListBreakpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggeeId: v.string(),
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
        location: v.optional(
          v.pipe(SourceLocationSchema, v.description('Breakpoint source location.')),
        ),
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
        status: v.optional(
          v.pipe(
            StatusMessageSchema,
            v.description(
              'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
            ),
          ),
        ),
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
    .output(SetBreakpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggeeId: v.string(),
        breakpointId: v.string(),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(GetBreakpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        debuggeeId: v.string(),
        breakpointId: v.string(),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
