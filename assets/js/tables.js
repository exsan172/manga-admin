/** Genuine DataTables with local data and explicit English labels. */
const tableLanguage = {
  search: 'Search manga:',
  lengthMenu: 'Show _MENU_ rows',
  info: 'Showing _START_–_END_ of _TOTAL_ manga',
  infoEmpty: 'No manga to display',
  infoFiltered: '(filtered from _MAX_ manga)',
  zeroRecords: 'No matching manga found.',
  emptyTable: 'No data available',
  paginate: { first: 'First', previous: 'Previous', next: 'Next', last: 'Last' },
  aria: {
    paginate: {
      first: 'First page',
      previous: 'Previous page',
      next: 'Next page',
      last: 'Last page',
    },
    orderable: 'Sort this column',
    orderableReverse: 'Reverse the sort order',
    orderableRemove: 'Remove sorting',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-datatable]').forEach((table) => {
    new DataTable(table, {
      pageLength: 5,
      lengthMenu: [5, 10, 25],
      order: [[0, 'asc']],
      language: tableLanguage,
    });
  });

  document.querySelectorAll('.dt-paging nav').forEach((navigation) => {
    navigation.setAttribute('aria-label', 'Table pagination');
  });
});
