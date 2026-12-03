import * as v from 'valibot'

export const GoogleExampleLibraryagentV1BookSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(v.string(), v.description('The name of the book author.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
        ),
      ),
      read: v.pipe(v.boolean(), v.description('Value indicating whether the book has been read.')),
      title: v.pipe(v.string(), v.description('The title of the book.')),
    }),
  ),
  v.description('A single book in the library.'),
)

export type GoogleExampleLibraryagentV1BookSchema = v.InferOutput<
  typeof GoogleExampleLibraryagentV1BookSchema
>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = v.pipe(
  v.partial(
    v.object({
      books: v.pipe(
        v.array(GoogleExampleLibraryagentV1BookSchema),
        v.description('The list of books.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for LibraryAgent.ListBooks.'),
)

export type GoogleExampleLibraryagentV1ListBooksResponseSchema = v.InferOutput<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
        ),
      ),
      theme: v.pipe(v.string(), v.description('The theme of the shelf')),
    }),
  ),
  v.description('A Shelf contains a collection of books with a theme.'),
)

export type GoogleExampleLibraryagentV1ShelfSchema = v.InferOutput<
  typeof GoogleExampleLibraryagentV1ShelfSchema
>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
        ),
      ),
      shelves: v.pipe(
        v.array(GoogleExampleLibraryagentV1ShelfSchema),
        v.description('The list of shelves.'),
      ),
    }),
  ),
  v.description('Response message for LibraryAgent.ListShelves.'),
)

export type GoogleExampleLibraryagentV1ListShelvesResponseSchema = v.InferOutput<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>
