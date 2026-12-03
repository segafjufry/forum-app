/**
 * Skenario pengujian alur login (End-to-End)
 *
 * - Login spec
 *   - should display the login page correctly
 *   - should display an alert when the email or password is wrong
 *   - should display the homepage with the user name when login is successful
 *
 * Catatan: seluruh request ke Forum API di-stub dengan cy.intercept sehingga
 * pengujian tidak bergantung pada akun atau koneksi ke server sungguhan.
 */
const API = 'https://forum-api.dicoding.dev/v1';

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': '*',
};

const fakeUser = {
  id: 'user-1',
  name: 'Budi Tester',
  email: 'budi@example.com',
  avatar: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
};

const fakeThread = {
  id: 'thread-1',
  title: 'Belajar Cypress',
  body: '<p>Isi diskusi</p>',
  category: 'testing',
  createdAt: '2026-01-01T00:00:00.000Z',
  ownerId: 'user-1',
  upVotesBy: [],
  downVotesBy: [],
  totalComments: 0,
};

function success(data) {
  return {
    statusCode: 200,
    headers: CORS_HEADERS,
    body: { status: 'success', message: 'ok', data },
  };
}

function fail(message, statusCode = 401) {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: { status: 'fail', message },
  };
}

describe('Login spec', () => {
  beforeEach(() => {
    cy.intercept('OPTIONS', `${API}/**`, { statusCode: 204, headers: CORS_HEADERS });
    cy.intercept('GET', `${API}/users`, success({ users: [fakeUser] }));
    cy.intercept('GET', `${API}/threads`, success({ threads: [fakeThread] }));
  });

  it('should display the login page correctly', () => {
    cy.intercept('GET', `${API}/users/me`, fail('Missing authentication'));
    cy.visit('/login');

    cy.get('input#email').should('be.visible');
    cy.get('input#password').should('be.visible');
    cy.contains('button', 'Masuk').should('be.visible');
  });

  it('should display an alert when the email or password is wrong', () => {
    cy.intercept('GET', `${API}/users/me`, fail('Missing authentication'));
    cy.intercept('POST', `${API}/login`, fail('email or password is wrong'));
    cy.visit('/login');

    cy.get('input#email').type('budi@example.com');
    cy.get('input#password').type('wrong-password');
    cy.contains('button', 'Masuk').click();

    cy.get('[role="alert"]').should('contain', 'email or password is wrong');
  });

  it('should display the homepage with the user name when login is successful', () => {
    cy.intercept('GET', `${API}/users/me`, fail('Missing authentication')).as('preload');
    cy.visit('/login');

    cy.wait('@preload');

    cy.intercept('GET', `${API}/users/me`, success({ user: fakeUser }));
    cy.intercept('POST', `${API}/login`, success({ token: 'fake-token' }));

    cy.get('input#email').type('budi@example.com');
    cy.get('input#password').type('secret123');
    cy.contains('button', 'Masuk').click();

    cy.location('pathname').should('eq', '/');
    cy.contains('Budi Tester').should('be.visible');
    cy.contains('button', 'Keluar').should('be.visible');
    cy.contains('Belajar Cypress').should('be.visible');
  });
});
