<#-- @ftlvariable name="post" type="ru.itmo.wp.domain.Post" -->
<#-- @ftlvariable name="commentForm" type="ru.itmo.wp.form.CommentForm" -->

<#import "/spring.ftl" as spring>
<#import "commons.ftlh" as c>

<@c.page>
    <@c.post post=post/>

    <div class="comments">
        <div class="header">Comments</div>

        <#if post.comments?size == 0>
            <p>No comments yet.</p>
        <#else>
            <#list post.comments as comment>
                <div class="comment">
                    <div class="information">
                        By ${comment.user.login}, ${comment.creationTime}
                    </div>
                    <div class="body">
                        ${comment.text}
                    </div>
                </div>
            </#list>
        </#if>
    </div>

    <#if user??>
        <div class="form">
            <div class="header">Add Comment</div>
            <div class="body">
                <form method="post" action="">
                    <div class="field">
                        <div class="name">
                            <label for="text">Text</label>
                        </div>
                        <div class="value">
                            <textarea id="text" name="text">${commentForm.text!}</textarea>
                        </div>
                        <@c.error "commentForm.text"/>
                    </div>
                    <div class="button-field">
                        <input type="submit" value="Comment">
                    </div>
                </form>
            </div>
        </div>
    </#if>
</@c.page>
