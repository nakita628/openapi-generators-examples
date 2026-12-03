import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggee: Schema.optionalKey(
            DebuggeeSchema.annotate({
              description:
                'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterDebuggeeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ControllerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggeeId: Schema.String,
          agentId: Schema.optionalKey(Schema.String),
          successOnTimeout: Schema.optionalKey(Schema.Boolean),
          waitToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListActiveBreakpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ControllerDebuggeesDebuggeeIdBreakpointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggeeId: Schema.String,
          id: Schema.String,
          breakpoint: Schema.optionalKey(
            BreakpointSchema.annotate({
              description:
                'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActiveBreakpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          clientVersion: Schema.optionalKey(Schema.String),
          includeInactive: Schema.optionalKey(Schema.Boolean),
          project: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDebuggeesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggeeId: Schema.String,
          'action.value': Schema.optionalKey(Schema.Literals(['CAPTURE', 'LOG'])),
          clientVersion: Schema.optionalKey(Schema.String),
          includeAllUsers: Schema.optionalKey(Schema.Boolean),
          includeInactive: Schema.optionalKey(Schema.Boolean),
          stripResults: Schema.optionalKey(Schema.Boolean),
          waitToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBreakpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggeeId: Schema.String,
          canaryOption: Schema.optionalKey(
            Schema.Literals([
              'CANARY_OPTION_UNSPECIFIED',
              'CANARY_OPTION_TRY_ENABLE',
              'CANARY_OPTION_TRY_DISABLE',
            ]),
          ),
          clientVersion: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(
            Schema.Literals(['CAPTURE', 'LOG']).annotate({
              description:
                'Action that the agent should perform when the code at the breakpoint location is hit.',
            }),
          ),
          canaryExpireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
            }),
          ),
          condition: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Time this breakpoint was created by the server in seconds resolution.',
            }),
          ),
          evaluatedExpressions: Schema.optionalKey(
            Schema.Array(VariableSchema).annotate({
              description:
                'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
            }),
          ),
          expressions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
            }),
          ),
          finalTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time this breakpoint was finalized as seen by the server in seconds resolution.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Breakpoint identifier, unique in the scope of the debuggee.',
            }),
          ),
          isFinalState: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
            }),
          ),
          location: Schema.optionalKey(
            SourceLocationSchema.annotate({ description: 'Breakpoint source location.' }),
          ),
          logLevel: Schema.optionalKey(
            Schema.Literals(['INFO', 'WARNING', 'ERROR']).annotate({
              description: 'Indicates the severity of the log. Only relevant when action is `LOG`.',
            }),
          ),
          logMessageFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
            }),
          ),
          stackFrames: Schema.optionalKey(
            Schema.Array(StackFrameSchema).annotate({
              description:
                'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'STATE_CANARY_PENDING_AGENTS',
              'STATE_CANARY_ACTIVE',
              'STATE_ROLLING_TO_ALL',
              'STATE_IS_FINAL',
            ]).annotate({ description: 'The current state of the breakpoint.' }),
          ),
          status: Schema.optionalKey(
            StatusMessageSchema.annotate({
              description:
                'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
            }),
          ),
          userEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'E-mail address of the user that created this breakpoint',
            }),
          ),
          variableTable: Schema.optionalKey(
            Schema.Array(VariableSchema).annotate({
              description:
                'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetBreakpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggeeId: Schema.String,
          breakpointId: Schema.String,
          clientVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBreakpointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          debuggeeId: Schema.String,
          breakpointId: Schema.String,
          clientVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
