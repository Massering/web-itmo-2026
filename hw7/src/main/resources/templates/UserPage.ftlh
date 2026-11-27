<#-- @ftlvariable name="profileUser" type="ru.itmo.wp.domain.User" -->
<#import "commons.ftlh" as c>

<@c.page>
    <#if profileUser??>
        <div class="profile datatable">
            <div class="caption">User profile</div>
            <table>
                <tbody>
                <tr>
                    <th>Id</th>
                    <td class="id">${profileUser.id}</td>
                </tr>
                <tr>
                    <th>Login</th>
                    <td class="login">${profileUser.login}</td>
                </tr>
                <tr>
                    <th>Created</th>
                    <td class="creationTime">${profileUser.creationTime}</td>
                </tr>
                </tbody>
            </table>
        </div>
    <#else>
        <div class="no-such-user">No such user</div>
    </#if>
</@c.page>