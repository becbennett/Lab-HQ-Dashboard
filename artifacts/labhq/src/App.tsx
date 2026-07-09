import React, { useState } from 'react';
import { SearchProvider } from '@/contexts/search-context';
import { AppShell } from '@/components/layout/app-shell';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import ClientsPage from '@/pages/clients';
import ClientDetailPage from '@/pages/clients/[id]';
import PlaceholderPage from '@/pages/placeholder';

function Router() {
  return (
    <Switch>
      <Route path="/" component={ClientsPage} />
      <Route path="/clients/:id" component={ClientDetailPage} />
      <Route path="/templates" component={PlaceholderPage} />
      <Route path="/branding" component={PlaceholderPage} />
      <Route path="/settings" component={PlaceholderPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <SearchProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <AppShell>
          <Router />
        </AppShell>
      </WouterRouter>
    </SearchProvider>
  );
}

export default App;
