import { initTRPC } from '@trpc/server'
import { BatchExecuteRouter } from './batch-execute'
import { BeginTransactionRouter } from './begin-transaction'
import { CommitTransactionRouter } from './commit-transaction'
import { ExecuteSqlRouter } from './execute-sql'
import { ExecuteRouter } from './execute'
import { RollbackTransactionRouter } from './rollback-transaction'

const t = initTRPC.create()

export const appRouter = t.router({
  BatchExecute: BatchExecuteRouter,
  BeginTransaction: BeginTransactionRouter,
  CommitTransaction: CommitTransactionRouter,
  ExecuteSql: ExecuteSqlRouter,
  Execute: ExecuteRouter,
  RollbackTransaction: RollbackTransactionRouter,
})
