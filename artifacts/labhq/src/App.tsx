import React from 'react';
import { SearchProvider } from '@/contexts/search-context';
import { AppShell } from '@/components/layout/app-shell';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import ClientsPage from '@/pages/clients';
import ClientDetailPage from '@/pages/clients/[id]';
import ActivityPage from '@/pages/activity';
import TemplatesPage from '@/pages/templates';
import BrandingPage from '@/pages/branding';
import SettingsPage from '@/pages/settings';

function Router() {
  return (
    <Switch>
      <Route path="/"             component={ClientsPage} />
      <Route path="/clients/:id"  component={ClientDetailPage} />
      <Route path="/activity"     component={ActivityPage} />
      <Route path="/templates"    component={TemplatesPage} />
      <Route path="/branding"     component={BrandingPage} />
      <Route path="/settings"     component={SettingsPage} />
      <Route                      component={NotFound} />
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
