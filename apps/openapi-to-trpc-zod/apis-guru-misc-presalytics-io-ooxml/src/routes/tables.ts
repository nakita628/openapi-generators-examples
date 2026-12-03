import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  TableBordersSchema,
  TableCellsSchema,
  TableColumnsSchema,
  TableRowsSchema,
  TableTableDataDTOSchema,
  TableTablesDetailsSchema,
  TableTablesSchema,
} from '../components'

const t = initTRPC.create()

export const TablesRouter = t.router({
  getTablesBordersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TableBordersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesCellsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TableCellsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesColumnsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TableColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TableTablesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesOpenOfficeXmlId: t.procedure
    .input(z.object({ id: z.uuid(), updated: z.boolean().default(true).exactOptional() }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesOpenOfficeXmlId: t.procedure
    .input(
      z.object({
        id: z.string(),
        openOfficeXml: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesRowsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TableRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesSvgId: t.procedure
    .input(z.object({ id: z.uuid(), use_cache: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableUpdateId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(TableTableDataDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableUpdateId: t.procedure
    .input(
      z.object({
        id: z.string(),
        tableData: z.array(z.array(z.string())).nullable().exactOptional(),
        tableId: z.uuid().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    )
    .output(TableTablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
