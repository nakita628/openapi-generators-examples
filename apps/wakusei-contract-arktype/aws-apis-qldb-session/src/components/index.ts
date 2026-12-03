import { type } from 'arktype'

export const SessionTokenSchema = type('string')
  .and(/^[A-Za-z-0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SessionTokenSchema = typeof SessionTokenSchema.infer

export const ProcessingTimeMillisecondsSchema = type('number.integer')

export type ProcessingTimeMillisecondsSchema = typeof ProcessingTimeMillisecondsSchema.infer

export const TimingInformationSchema = type({
  'ProcessingTimeMilliseconds?': type(ProcessingTimeMillisecondsSchema).and(
    type('unknown').describe(
      'The amount of time that QLDB spent on processing the command, measured in milliseconds.',
    ),
  ),
}).describe(
  'Contains server-side performance information for a command. Amazon QLDB captures timing information between the times when it receives the request and when it sends the corresponding response.',
)

export type TimingInformationSchema = typeof TimingInformationSchema.infer

export const StartSessionResultSchema = type({
  'SessionToken?': type(SessionTokenSchema).and(
    type('unknown').describe(
      'Session token of the started session. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
    ),
  ),
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
}).describe('Contains the details of the started session.')

export type StartSessionResultSchema = typeof StartSessionResultSchema.infer

export const TransactionIdSchema = type('string')
  .and(/^[A-Za-z-0-9]+$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type TransactionIdSchema = typeof TransactionIdSchema.infer

export const StartTransactionResultSchema = type({
  'TransactionId?': type(TransactionIdSchema).and(
    type('unknown').describe('The transaction ID of the started transaction.'),
  ),
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
}).describe('Contains the details of the started transaction.')

export type StartTransactionResultSchema = typeof StartTransactionResultSchema.infer

export const EndSessionResultSchema = type({
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
}).describe('Contains the details of the ended session.')

export type EndSessionResultSchema = typeof EndSessionResultSchema.infer

export const CommitDigestSchema = type('string')

export type CommitDigestSchema = typeof CommitDigestSchema.infer

export const ReadIOsSchema = type('number.integer')

export type ReadIOsSchema = typeof ReadIOsSchema.infer

export const WriteIOsSchema = type('number.integer')

export type WriteIOsSchema = typeof WriteIOsSchema.infer

export const IOUsageSchema = type({
  'ReadIOs?': type(ReadIOsSchema).and(
    type('unknown').describe('The number of read I/O requests that the command made.'),
  ),
  'WriteIOs?': type(WriteIOsSchema).and(
    type('unknown').describe('The number of write I/O requests that the command made.'),
  ),
}).describe('Contains I/O usage metrics for a command that was invoked.')

export type IOUsageSchema = typeof IOUsageSchema.infer

export const CommitTransactionResultSchema = type({
  'TransactionId?': type(TransactionIdSchema).and(
    type('unknown').describe('The transaction ID of the committed transaction.'),
  ),
  'CommitDigest?': type(CommitDigestSchema).and(
    type('unknown').describe('The commit digest of the committed transaction.'),
  ),
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
  'ConsumedIOs?': type(IOUsageSchema).and(
    type('unknown').describe(
      'Contains metrics about the number of I/O requests that were consumed.',
    ),
  ),
}).describe('Contains the details of the committed transaction.')

export type CommitTransactionResultSchema = typeof CommitTransactionResultSchema.infer

export const AbortTransactionResultSchema = type({
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
}).describe('Contains the details of the aborted transaction.')

export type AbortTransactionResultSchema = typeof AbortTransactionResultSchema.infer

export const IonBinarySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type IonBinarySchema = typeof IonBinarySchema.infer

export const IonTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))

export type IonTextSchema = typeof IonTextSchema.infer

export const ValueHolderSchema = type({
  'IonBinary?': type(IonBinarySchema).and(
    type('unknown').describe(
      'An Amazon Ion binary value contained in a <code>ValueHolder</code> structure.',
    ),
  ),
  'IonText?': type(IonTextSchema).and(
    type('unknown').describe(
      'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
    ),
  ),
}).describe('A structure that can contain a value in multiple encoding formats.')

export type ValueHolderSchema = typeof ValueHolderSchema.infer

export const ValueHoldersSchema = type(ValueHolderSchema).array()

export type ValueHoldersSchema = typeof ValueHoldersSchema.infer

export const PageTokenSchema = type('string')
  .and(/^[A-Za-z-0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PageTokenSchema = typeof PageTokenSchema.infer

export const PageSchema = type({
  'Values?': type(ValueHoldersSchema).and(
    type('unknown').describe('A structure that contains values in multiple encoding formats.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe('The token of the next page.'),
  ),
}).describe('Contains details of the fetched page.')

export type PageSchema = typeof PageSchema.infer

export const ExecuteStatementResultSchema = type({
  'FirstPage?': type(PageSchema).and(
    type('unknown').describe('Contains the details of the first fetched page.'),
  ),
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
  'ConsumedIOs?': type(IOUsageSchema).and(
    type('unknown').describe(
      'Contains metrics about the number of I/O requests that were consumed.',
    ),
  ),
}).describe('Contains the details of the executed statement.')

export type ExecuteStatementResultSchema = typeof ExecuteStatementResultSchema.infer

export const FetchPageResultSchema = type({
  'Page?': type(PageSchema).and(type('unknown').describe('Contains details of the fetched page.')),
  'TimingInformation?': type(TimingInformationSchema).and(
    type('unknown').describe('Contains server-side performance information for the command.'),
  ),
  'ConsumedIOs?': type(IOUsageSchema).and(
    type('unknown').describe(
      'Contains metrics about the number of I/O requests that were consumed.',
    ),
  ),
}).describe('Contains the page that was fetched.')

export type FetchPageResultSchema = typeof FetchPageResultSchema.infer

export const SendCommandResultSchema = type({
  'StartSession?': type(StartSessionResultSchema).and(
    type('unknown').describe(
      'Contains the details of the started session that includes a session token. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
    ),
  ),
  'StartTransaction?': type(StartTransactionResultSchema).and(
    type('unknown').describe('Contains the details of the started transaction.'),
  ),
  'EndSession?': type(EndSessionResultSchema).and(
    type('unknown').describe('Contains the details of the ended session.'),
  ),
  'CommitTransaction?': type(CommitTransactionResultSchema).and(
    type('unknown').describe('Contains the details of the committed transaction.'),
  ),
  'AbortTransaction?': type(AbortTransactionResultSchema).and(
    type('unknown').describe('Contains the details of the aborted transaction.'),
  ),
  'ExecuteStatement?': type(ExecuteStatementResultSchema).and(
    type('unknown').describe('Contains the details of the executed statement.'),
  ),
  'FetchPage?': type(FetchPageResultSchema).and(
    type('unknown').describe('Contains the details of the fetched page.'),
  ),
})

export type SendCommandResultSchema = typeof SendCommandResultSchema.infer

export const LedgerNameSchema = type('string')
  .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type LedgerNameSchema = typeof LedgerNameSchema.infer

export const StartSessionRequestSchema = type({
  LedgerName: type(LedgerNameSchema).and(
    type('unknown').describe('The name of the ledger to start a new session against.'),
  ),
}).describe('Specifies a request to start a new session.')

export type StartSessionRequestSchema = typeof StartSessionRequestSchema.infer

export const StartTransactionRequestSchema = type({}).describe(
  'Specifies a request to start a transaction.',
)

export type StartTransactionRequestSchema = typeof StartTransactionRequestSchema.infer

export const EndSessionRequestSchema = type({}).describe('Specifies a request to end the session.')

export type EndSessionRequestSchema = typeof EndSessionRequestSchema.infer

export const CommitTransactionRequestSchema = type({
  TransactionId: type(TransactionIdSchema).and(
    type('unknown').describe('Specifies the transaction ID of the transaction to commit.'),
  ),
  CommitDigest: type(CommitDigestSchema).and(
    type('unknown').describe(
      '<p>Specifies the commit digest for the transaction to commit. For every active transaction, the commit digest must be passed. QLDB validates <code>CommitDigest</code> and rejects the commit with an error if the digest computed on the client does not match the digest computed by QLDB.</p> <p>The purpose of the <code>CommitDigest</code> parameter is to ensure that QLDB commits a transaction if and only if the server has processed the exact set of statements sent by the client, in the same order that client sent them, and with no duplicates.</p>',
    ),
  ),
}).describe('Contains the details of the transaction to commit.')

export type CommitTransactionRequestSchema = typeof CommitTransactionRequestSchema.infer

export const AbortTransactionRequestSchema = type({}).describe(
  'Contains the details of the transaction to abort.',
)

export type AbortTransactionRequestSchema = typeof AbortTransactionRequestSchema.infer

export const StatementSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type StatementSchema = typeof StatementSchema.infer

export const StatementParametersSchema = type(ValueHolderSchema).array()

export type StatementParametersSchema = typeof StatementParametersSchema.infer

export const ExecuteStatementRequestSchema = type({
  TransactionId: type(TransactionIdSchema).and(
    type('unknown').describe('Specifies the transaction ID of the request.'),
  ),
  Statement: type(StatementSchema).and(
    type('unknown').describe('Specifies the statement of the request.'),
  ),
  'Parameters?': type(StatementParametersSchema).and(
    type('unknown').describe(
      'Specifies the parameters for the parameterized statement in the request.',
    ),
  ),
}).describe('Specifies a request to execute a statement.')

export type ExecuteStatementRequestSchema = typeof ExecuteStatementRequestSchema.infer

export const FetchPageRequestSchema = type({
  TransactionId: type(TransactionIdSchema).and(
    type('unknown').describe('Specifies the transaction ID of the page to be fetched.'),
  ),
  NextPageToken: type(PageTokenSchema).and(
    type('unknown').describe('Specifies the next page token of the page to be fetched.'),
  ),
}).describe('Specifies the details of the page to be fetched.')

export type FetchPageRequestSchema = typeof FetchPageRequestSchema.infer

export const SendCommandRequestSchema = type({
  'SessionToken?': type(SessionTokenSchema).and(
    type('unknown').describe(
      '<p>Specifies the session token for the current command. A session token is constant throughout the life of the session.</p> <p>To obtain a session token, run the <code>StartSession</code> command. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.</p>',
    ),
  ),
  'StartSession?': type(StartSessionRequestSchema).and(
    type('unknown').describe(
      'Command to start a new session. A session token is obtained as part of the response.',
    ),
  ),
  'StartTransaction?': type(StartTransactionRequestSchema).and(
    type('unknown').describe('Command to start a new transaction.'),
  ),
  'EndSession?': type(EndSessionRequestSchema).and(
    type('unknown').describe('Command to end the current session.'),
  ),
  'CommitTransaction?': type(CommitTransactionRequestSchema).and(
    type('unknown').describe('Command to commit the specified transaction.'),
  ),
  'AbortTransaction?': type(AbortTransactionRequestSchema).and(
    type('unknown').describe('Command to abort the current transaction.'),
  ),
  'ExecuteStatement?': type(ExecuteStatementRequestSchema).and(
    type('unknown').describe('Command to execute a statement in the specified transaction.'),
  ),
  'FetchPage?': type(FetchPageRequestSchema).and(
    type('unknown').describe('Command to fetch a page.'),
  ),
})

export type SendCommandRequestSchema = typeof SendCommandRequestSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const InvalidSessionExceptionSchema = type('unknown')

export type InvalidSessionExceptionSchema = typeof InvalidSessionExceptionSchema.infer

export const OccConflictExceptionSchema = type('unknown')

export type OccConflictExceptionSchema = typeof OccConflictExceptionSchema.infer

export const RateExceededExceptionSchema = type('unknown')

export type RateExceededExceptionSchema = typeof RateExceededExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const CapacityExceededExceptionSchema = type('unknown')

export type CapacityExceededExceptionSchema = typeof CapacityExceededExceptionSchema.infer
