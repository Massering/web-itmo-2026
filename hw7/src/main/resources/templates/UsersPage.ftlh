<#import "/spring.ftl" as spring>
<#import "commons.ftlh" as c>

<@c.page>
    <div class="users datatable">
        <div class="caption">User</div>
        <table>
            <thead>
            <tr>
                <th>Id</th>
                <th>Login</th>
                <th>Created</th>
                <th>Status</th>
                <#if user?? && user.admin>
                    <th>Action</th>
                </#if>
            </tr>
            </thead>
            <tbody>
            <#if users?size==0>
                <tr class="noData">
                    <td colspan="5">
                        No data
                    </td>
                </tr>
            <#else>
                <#list users as u>
                    <tr>
                        <td class="id">${u.id}</td>
                        <td class="login">${u.login}</td>
                        <td class="creationTime">${u.creationTime}</td>
                        <td class="status">${u.disabled?then("disabled", "active")}</td>
                        <#if user?? && user.admin>
                            <td class="action">
                                <#if u.admin>
                                    <span class="admin-label">admin</span>
                                <#elseif u.disabled>
                                    <form method="post" action="<@spring.url ('/users/' + u.id?c + '/enable')/>">
                                        <input type="submit" value="Enable">
                                    </form>
                                <#else>
                                    <form method="post" action="<@spring.url ('/users/' + u.id?c + '/disable')/>">
                                        <input type="submit" value="Disable">
                                    </form>
                                </#if>
                            </td>
                        </#if>
                    </tr>
                </#list>
            </#if>
            </tbody>
        </table>
    </div>
</@c.page>
