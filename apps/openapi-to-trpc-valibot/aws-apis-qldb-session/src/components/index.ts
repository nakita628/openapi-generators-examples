import * as v from 'valibot'

export const SessionTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z-0-9+\/=]+$/),
  v.minCodePoints(4),
  v.maxCodePoints(1024),
)

export type SessionTokenSchema = v.InferOutput<typeof SessionTokenSchema>

export const ProcessingTimeMillisecondsSchema = v.pipe(v.number(), v.integer())

export type ProcessingTimeMillisecondsSchema = v.InferOutput<
  typeof ProcessingTimeMillisecondsSchema
>

export const TimingInformationSchema = v.pipe(
  v.partial(
    v.object({
      ProcessingTimeMilliseconds: v.intersect([
        ProcessingTimeMillisecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time that QLDB spent on processing the command, measured in milliseconds.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains server-side performance information for a command. Amazon QLDB captures timing information between the times when it receives the request and when it sends the corresponding response.',
  ),
)

export type TimingInformationSchema = v.InferOutput<typeof TimingInformationSchema>

export const StartSessionResultSchema = v.pipe(
  v.partial(
    v.object({
      SessionToken: v.intersect([
        SessionTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Session token of the started session. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
          ),
        ),
      ]),
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the details of the started session.'),
)

export type StartSessionResultSchema = v.InferOutput<typeof StartSessionResultSchema>

export const TransactionIdSchema = v.pipe(v.string(), v.regex(/^[A-Za-z-0-9]+$/), v.codePoints(22))

export type TransactionIdSchema = v.InferOutput<typeof TransactionIdSchema>

export const StartTransactionResultSchema = v.pipe(
  v.partial(
    v.object({
      TransactionId: v.intersect([
        TransactionIdSchema,
        v.pipe(v.any(), v.description('The transaction ID of the started transaction.')),
      ]),
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the details of the started transaction.'),
)

export type StartTransactionResultSchema = v.InferOutput<typeof StartTransactionResultSchema>

export const EndSessionResultSchema = v.pipe(
  v.partial(
    v.object({
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the details of the ended session.'),
)

export type EndSessionResultSchema = v.InferOutput<typeof EndSessionResultSchema>

export const CommitDigestSchema = v.string()

export type CommitDigestSchema = v.InferOutput<typeof CommitDigestSchema>

export const ReadIOsSchema = v.pipe(v.number(), v.integer())

export type ReadIOsSchema = v.InferOutput<typeof ReadIOsSchema>

export const WriteIOsSchema = v.pipe(v.number(), v.integer())

export type WriteIOsSchema = v.InferOutput<typeof WriteIOsSchema>

export const IOUsageSchema = v.pipe(
  v.partial(
    v.object({
      ReadIOs: v.intersect([
        ReadIOsSchema,
        v.pipe(v.any(), v.description('The number of read I/O requests that the command made.')),
      ]),
      WriteIOs: v.intersect([
        WriteIOsSchema,
        v.pipe(v.any(), v.description('The number of write I/O requests that the command made.')),
      ]),
    }),
  ),
  v.description('Contains I/O usage metrics for a command that was invoked.'),
)

export type IOUsageSchema = v.InferOutput<typeof IOUsageSchema>

export const CommitTransactionResultSchema = v.pipe(
  v.partial(
    v.object({
      TransactionId: v.intersect([
        TransactionIdSchema,
        v.pipe(v.any(), v.description('The transaction ID of the committed transaction.')),
      ]),
      CommitDigest: v.intersect([
        CommitDigestSchema,
        v.pipe(v.any(), v.description('The commit digest of the committed transaction.')),
      ]),
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
      ConsumedIOs: v.intersect([
        IOUsageSchema,
        v.pipe(
          v.any(),
          v.description('Contains metrics about the number of I/O requests that were consumed.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the details of the committed transaction.'),
)

export type CommitTransactionResultSchema = v.InferOutput<typeof CommitTransactionResultSchema>

export const AbortTransactionResultSchema = v.pipe(
  v.partial(
    v.object({
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the details of the aborted transaction.'),
)

export type AbortTransactionResultSchema = v.InferOutput<typeof AbortTransactionResultSchema>

export const IonBinarySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(131072))

export type IonBinarySchema = v.InferOutput<typeof IonBinarySchema>

export const IonTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576))

export type IonTextSchema = v.InferOutput<typeof IonTextSchema>

export const ValueHolderSchema = v.pipe(
  v.partial(
    v.object({
      IonBinary: v.intersect([
        IonBinarySchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Ion binary value contained in a <code>ValueHolder</code> structure.',
          ),
        ),
      ]),
      IonText: v.intersect([
        IonTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A structure that can contain a value in multiple encoding formats.'),
)

export type ValueHolderSchema = v.InferOutput<typeof ValueHolderSchema>

export const ValueHoldersSchema = v.array(ValueHolderSchema)

export type ValueHoldersSchema = v.InferOutput<typeof ValueHoldersSchema>

export const PageTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z-0-9+\/=]+$/),
  v.minCodePoints(4),
  v.maxCodePoints(1024),
)

export type PageTokenSchema = v.InferOutput<typeof PageTokenSchema>

export const PageSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ValueHoldersSchema,
        v.pipe(
          v.any(),
          v.description('A structure that contains values in multiple encoding formats.'),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(v.any(), v.description('The token of the next page.')),
      ]),
    }),
  ),
  v.description('Contains details of the fetched page.'),
)

export type PageSchema = v.InferOutput<typeof PageSchema>

export const ExecuteStatementResultSchema = v.pipe(
  v.partial(
    v.object({
      FirstPage: v.intersect([
        PageSchema,
        v.pipe(v.any(), v.description('Contains the details of the first fetched page.')),
      ]),
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
      ConsumedIOs: v.intersect([
        IOUsageSchema,
        v.pipe(
          v.any(),
          v.description('Contains metrics about the number of I/O requests that were consumed.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the details of the executed statement.'),
)

export type ExecuteStatementResultSchema = v.InferOutput<typeof ExecuteStatementResultSchema>

export const FetchPageResultSchema = v.pipe(
  v.partial(
    v.object({
      Page: v.intersect([
        PageSchema,
        v.pipe(v.any(), v.description('Contains details of the fetched page.')),
      ]),
      TimingInformation: v.intersect([
        TimingInformationSchema,
        v.pipe(
          v.any(),
          v.description('Contains server-side performance information for the command.'),
        ),
      ]),
      ConsumedIOs: v.intersect([
        IOUsageSchema,
        v.pipe(
          v.any(),
          v.description('Contains metrics about the number of I/O requests that were consumed.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the page that was fetched.'),
)

export type FetchPageResultSchema = v.InferOutput<typeof FetchPageResultSchema>

export const SendCommandResultSchema = v.partial(
  v.object({
    StartSession: v.intersect([
      StartSessionResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the details of the started session that includes a session token. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
        ),
      ),
    ]),
    StartTransaction: v.intersect([
      StartTransactionResultSchema,
      v.pipe(v.any(), v.description('Contains the details of the started transaction.')),
    ]),
    EndSession: v.intersect([
      EndSessionResultSchema,
      v.pipe(v.any(), v.description('Contains the details of the ended session.')),
    ]),
    CommitTransaction: v.intersect([
      CommitTransactionResultSchema,
      v.pipe(v.any(), v.description('Contains the details of the committed transaction.')),
    ]),
    AbortTransaction: v.intersect([
      AbortTransactionResultSchema,
      v.pipe(v.any(), v.description('Contains the details of the aborted transaction.')),
    ]),
    ExecuteStatement: v.intersect([
      ExecuteStatementResultSchema,
      v.pipe(v.any(), v.description('Contains the details of the executed statement.')),
    ]),
    FetchPage: v.intersect([
      FetchPageResultSchema,
      v.pipe(v.any(), v.description('Contains the details of the fetched page.')),
    ]),
  }),
)

export type SendCommandResultSchema = v.InferOutput<typeof SendCommandResultSchema>

export const LedgerNameSchema = v.pipe(
  v.string(),
  v.regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type LedgerNameSchema = v.InferOutput<typeof LedgerNameSchema>

export const StartSessionRequestSchema = v.pipe(
  v.object({
    LedgerName: v.intersect([
      LedgerNameSchema,
      v.pipe(v.any(), v.description('The name of the ledger to start a new session against.')),
    ]),
  }),
  v.description('Specifies a request to start a new session.'),
)

export type StartSessionRequestSchema = v.InferOutput<typeof StartSessionRequestSchema>

export const StartTransactionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Specifies a request to start a transaction.'),
)

export type StartTransactionRequestSchema = v.InferOutput<typeof StartTransactionRequestSchema>

export const EndSessionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Specifies a request to end the session.'),
)

export type EndSessionRequestSchema = v.InferOutput<typeof EndSessionRequestSchema>

export const CommitTransactionRequestSchema = v.pipe(
  v.object({
    TransactionId: v.intersect([
      TransactionIdSchema,
      v.pipe(v.any(), v.description('Specifies the transaction ID of the transaction to commit.')),
    ]),
    CommitDigest: v.intersect([
      CommitDigestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the commit digest for the transaction to commit. For every active transaction, the commit digest must be passed. QLDB validates <code>CommitDigest</code> and rejects the commit with an error if the digest computed on the client does not match the digest computed by QLDB.</p> <p>The purpose of the <code>CommitDigest</code> parameter is to ensure that QLDB commits a transaction if and only if the server has processed the exact set of statements sent by the client, in the same order that client sent them, and with no duplicates.</p>',
        ),
      ),
    ]),
  }),
  v.description('Contains the details of the transaction to commit.'),
)

export type CommitTransactionRequestSchema = v.InferOutput<typeof CommitTransactionRequestSchema>

export const AbortTransactionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the details of the transaction to abort.'),
)

export type AbortTransactionRequestSchema = v.InferOutput<typeof AbortTransactionRequestSchema>

export const StatementSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000))

export type StatementSchema = v.InferOutput<typeof StatementSchema>

export const StatementParametersSchema = v.array(ValueHolderSchema)

export type StatementParametersSchema = v.InferOutput<typeof StatementParametersSchema>

export const ExecuteStatementRequestSchema = v.pipe(
  v.object({
    TransactionId: v.intersect([
      TransactionIdSchema,
      v.pipe(v.any(), v.description('Specifies the transaction ID of the request.')),
    ]),
    Statement: v.intersect([
      StatementSchema,
      v.pipe(v.any(), v.description('Specifies the statement of the request.')),
    ]),
    Parameters: v.optional(
      v.intersect([
        StatementParametersSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the parameters for the parameterized statement in the request.'),
        ),
      ]),
    ),
  }),
  v.description('Specifies a request to execute a statement.'),
)

export type ExecuteStatementRequestSchema = v.InferOutput<typeof ExecuteStatementRequestSchema>

export const FetchPageRequestSchema = v.pipe(
  v.object({
    TransactionId: v.intersect([
      TransactionIdSchema,
      v.pipe(v.any(), v.description('Specifies the transaction ID of the page to be fetched.')),
    ]),
    NextPageToken: v.intersect([
      PageTokenSchema,
      v.pipe(v.any(), v.description('Specifies the next page token of the page to be fetched.')),
    ]),
  }),
  v.description('Specifies the details of the page to be fetched.'),
)

export type FetchPageRequestSchema = v.InferOutput<typeof FetchPageRequestSchema>

export const SendCommandRequestSchema = v.partial(
  v.object({
    SessionToken: v.intersect([
      SessionTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the session token for the current command. A session token is constant throughout the life of the session.</p> <p>To obtain a session token, run the <code>StartSession</code> command. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.</p>',
        ),
      ),
    ]),
    StartSession: v.intersect([
      StartSessionRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          'Command to start a new session. A session token is obtained as part of the response.',
        ),
      ),
    ]),
    StartTransaction: v.intersect([
      StartTransactionRequestSchema,
      v.pipe(v.any(), v.description('Command to start a new transaction.')),
    ]),
    EndSession: v.intersect([
      EndSessionRequestSchema,
      v.pipe(v.any(), v.description('Command to end the current session.')),
    ]),
    CommitTransaction: v.intersect([
      CommitTransactionRequestSchema,
      v.pipe(v.any(), v.description('Command to commit the specified transaction.')),
    ]),
    AbortTransaction: v.intersect([
      AbortTransactionRequestSchema,
      v.pipe(v.any(), v.description('Command to abort the current transaction.')),
    ]),
    ExecuteStatement: v.intersect([
      ExecuteStatementRequestSchema,
      v.pipe(
        v.any(),
        v.description('Command to execute a statement in the specified transaction.'),
      ),
    ]),
    FetchPage: v.intersect([
      FetchPageRequestSchema,
      v.pipe(v.any(), v.description('Command to fetch a page.')),
    ]),
  }),
)

export type SendCommandRequestSchema = v.InferOutput<typeof SendCommandRequestSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestExceptionSchema = v.InferOutput<typeof BadRequestExceptionSchema>

export const InvalidSessionExceptionSchema = v.any()

export type InvalidSessionExceptionSchema = v.InferOutput<typeof InvalidSessionExceptionSchema>

export const OccConflictExceptionSchema = v.any()

export type OccConflictExceptionSchema = v.InferOutput<typeof OccConflictExceptionSchema>

export const RateExceededExceptionSchema = v.any()

export type RateExceededExceptionSchema = v.InferOutput<typeof RateExceededExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CapacityExceededExceptionSchema = v.any()

export type CapacityExceededExceptionSchema = v.InferOutput<typeof CapacityExceededExceptionSchema>
