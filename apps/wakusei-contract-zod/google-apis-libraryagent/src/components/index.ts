import * as z from 'zod'

export const GoogleExampleLibraryagentV1BookSchema = z
  .object({
    author: z.string().meta({ description: 'The name of the book author.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
      })
      .exactOptional(),
    read: z
      .boolean()
      .meta({ description: 'Value indicating whether the book has been read.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the book.' }).exactOptional(),
  })
  .meta({ description: 'A single book in the library.' })

export type GoogleExampleLibraryagentV1BookSchema = z.infer<
  typeof GoogleExampleLibraryagentV1BookSchema
>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = z
  .object({
    books: z
      .array(GoogleExampleLibraryagentV1BookSchema)
      .meta({ description: 'The list of books.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for LibraryAgent.ListBooks.' })

export type GoogleExampleLibraryagentV1ListBooksResponseSchema = z.infer<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
      })
      .exactOptional(),
    theme: z.string().meta({ description: 'The theme of the shelf' }).exactOptional(),
  })
  .meta({ description: 'A Shelf contains a collection of books with a theme.' })

export type GoogleExampleLibraryagentV1ShelfSchema = z.infer<
  typeof GoogleExampleLibraryagentV1ShelfSchema
>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
      })
      .exactOptional(),
    shelves: z
      .array(GoogleExampleLibraryagentV1ShelfSchema)
      .meta({ description: 'The list of shelves.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for LibraryAgent.ListShelves.' })

export type GoogleExampleLibraryagentV1ListShelvesResponseSchema = z.infer<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>
